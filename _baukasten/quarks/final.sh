cd /tmp/claude-0/s/517991395765/scratchpad/work
bl/bin/python bake.py 1 b 2048 32 2>&1 | grep -E "^max|Error:" &
bl/bin/python bake.py 1 a 3072 28 2>&1 | grep -E "^max|Error:" &
bl/bin/python bake.py 2 r 3072 28 2>&1 | grep -E "^max|Error:" &
bl/bin/python bake.py 3 r 3072 28 2>&1 | grep -E "^max|Error:" &
wait; bl/bin/python emit.py; echo FERTIG
