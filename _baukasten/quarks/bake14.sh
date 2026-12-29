# bake9.sh <px> <samples>: Räume 14-18 backen, dann ausgeben
cd /tmp/claude-0/s/517991395765/scratchpad/work
for r in 14 15 16 17; do bl/bin/python bake.py $r r $1 $2 2>&1 | grep -E "^max|Error:" & done; wait
bl/bin/python bake.py 18 r $1 $2 2>&1 | grep -E "^max|Error:"
bl/bin/python emit14.py | grep -v oidn; echo FERTIG
