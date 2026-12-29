"""Publish the tested dist folder to the gh-pages branch of this project's origin."""
from pathlib import Path
import shutil
import subprocess
import tempfile

root = Path(__file__).resolve().parents[1]


def git(*args, cwd=root):
    return subprocess.check_output(["git", *args], cwd=cwd, text=True).strip()


if __name__ == "__main__":
    if git("branch", "--show-current") != "main" or git("status", "--porcelain"):
        raise SystemExit("Publish from a clean main branch.")
    remote = git("remote", "get-url", "origin")
    revision = git("rev-parse", "HEAD")
    if not git("ls-remote", remote, "refs/heads/main").startswith(revision):
        raise SystemExit("Local and remote main must match.")
    if not (root / "dist/index.html").is_file():
        raise SystemExit("Build and test dist before publishing.")

    # Keep the release branch and its index separate from the source checkout.
    with tempfile.TemporaryDirectory() as temp:
        site = Path(temp) / "site"
        shutil.copytree(root / "dist", site, ignore=shutil.ignore_patterns(".DS_Store", ".git"))
        (site / ".nojekyll").touch()
        git("init", "-b", "gh-pages", cwd=site)
        for key in ("user.name", "user.email"):
            git("config", key, git("config", key), cwd=site)
        if git("ls-remote", remote, "refs/heads/gh-pages"):
            git("fetch", remote, "refs/heads/gh-pages", cwd=site)
            git("reset", "--mixed", "FETCH_HEAD", cwd=site)
        git("add", "-A", cwd=site)
        if git("diff", "--cached", "--name-only", cwd=site):
            git("commit", "-m", "Publish portfolio from " + revision[:10], cwd=site)
            git("push", remote, "gh-pages:gh-pages", cwd=site)
        else:
            print("The remote site already matches dist.")
