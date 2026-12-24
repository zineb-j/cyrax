
# CYRAX Development Workflow

## 1. Main Branch
- `main` contains stable, reviewed code.
- Do not develop directly on `main`.

## 2. Feature Branches
Create a separate branch for every task.

Naming conventions:
- feat/ for new features
- fix/ for bug fixes
- chore/ for maintenance
- docs/ for documentation
- test/ for tests
- refactor/ for restructuring

## 3. Development Process
1. Update your local main branch.
2. Create a task-specific branch.
3. Implement your changes.
4. Test your changes.
5. Commit with a clear message.
6. Push your branch.
7. Open a Pull Request into main.
8. Request review from the other co-founder.
9. Merge after approval.

## 4. Commit Convention
Use:
type: short description

Examples:
- feat: add file upload endpoint
- fix: validate file size
- docs: update installation guide
- chore: configure development environment

## 5. Collaboration Rules
- Keep commits focused.
- Do not commit secrets or private data.
- Never commit .env files.
- Keep .env.example updated.
- Review changes before merging.
- Resolve conflicts together.
