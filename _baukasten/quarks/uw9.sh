cd /tmp/claude-0/s/517991395765/scratchpad/work
for r in 9 10 11 12 13; do bl/bin/python unwrap.py $r AABB 2>&1 | grep -E "Fuell|Error" & done; wait; echo UNWRAP-FERTIG
