# Deployment Script for GitHub Pages (Private Source -> Public Page)

# 1. Build the project
echo "Building project..."
npm run build

# 2. Check if build was successful
if (!(Test-Path "dist")) {
    Write-Error "Build failed! 'dist' directory not found."
    exit 1
}

# 3. Navigate to dist folder
cd dist

# 4. Initialize git (if not already done)
if (!(Test-Path ".git")) {
    git init
    git branch -M main
}

# 5. Add all files
git add -A

# 6. Commit
$date = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
git commit -m "deploy: $date"

# 7. Instructions for first run
Write-Host "--------------------------------------------------------"
Write-Host "Build complete and committed to 'dist' folder."
Write-Host "If this is your first time, run this inside 'dist' folder:"
Write-Host "git remote add origin https://github.com/USERNAME/REPO-NAME.git"
Write-Host "Then push: git push -f origin main"
Write-Host "--------------------------------------------------------"

# Optional: Push automatically if remote exists
# git push -f origin main

cd ..
