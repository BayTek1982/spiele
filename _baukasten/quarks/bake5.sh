# bake5.sh <px> <samples>: Räume 4-8 backen, dann alles ausgeben
cd /tmp/claude-0/s/517991395765/scratchpad/work
for r in 4 5 6 7; do bl/bin/python bake.py $r r $1 $2 2>&1 | grep -E "^max|Error:" & done; wait
bl/bin/python bake.py 8 r $1 $2 2>&1 | grep -E "^max|Error:"
bl/bin/python emit.py | grep -v oidn; echo FERTIG
