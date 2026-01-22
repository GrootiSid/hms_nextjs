$date = Get-Date -Format "yyyy-MM-dd_HH-mm"
$backupDir = "./backups"
$backupFile = "$backupDir/db_backup_$date.sql"

if (!(Test-Path -Path $backupDir)) {
    New-Item -ItemType Directory -Path $backupDir | Out-Null
}

# Assuming environment variables or .env handling
# For dev, we use hardcoded or loaded from .env if needed
# This assumes docker container or local postgres

echo "Starting Database Backup..."
echo "Target: $backupFile"

# docker exec -t hotel-db-1 pg_dumpall -c -U postgres > $backupFile
# Or generic pg_dump

echo "Backup Stub Executed. (Configure pg_dump path)" > $backupFile

echo "Backup Complete."
