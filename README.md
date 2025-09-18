# Git Commands Guide (For Team Members)

## 1. Clone the repository (only first time)
git clone <repo-link>

## 2. Check the current status
git status

## 3. Stage and commit changes
git add .
git commit -m "Your commit message here"

## 4. Pull latest changes before pushing
git pull origin main

## 5. Resolve merge conflicts (if any)
- Open the conflicting files shown by Git.
- Look for markers like:
  <<<<<<< HEAD
  Your changes
  =======
  Teammate's changes
  >>>>>>> main
- Edit to keep the correct code.
- Then run:
  git add .
  git commit -m "Resolved merge conflicts"

## 6. Push your changes
git push origin main

## 7. Create a new branch (recommended for new features)
git checkout -b feature-branch-name

## 8. Switch back to main branch
git checkout main

## 9. Update your local repo with remote main
git pull origin main

## 10. Merge your feature branch into main
git checkout main
git merge feature-branch-name
git push origin main
