# bake9.sh <px> <samples>: Räume 9-13 backen, dann ausgeben
cd /tmp/claude-0/s/517991395765/scratchpad/work
for r in 9 10 11 12; do bl/bin/python bake.py $r r $1 $2 2>&1 | grep -E "^max|Error:" & done; wait
bl/bin/python bake.py 13 r $1 $2 2>&1 | grep -E "^max|Error:"
bl/bin/python emit9.py | grep -v oidn; echo FERTIG
