# Run from the repository root before committing an update.
import subprocess
import sys
for args in [[sys.executable,'scripts/sync.py'],['node','--check','assets/site.js'],['node','scripts/check.cjs'],[sys.executable,'scripts/sync.py','--check']]:
    subprocess.run(args,check=True)
