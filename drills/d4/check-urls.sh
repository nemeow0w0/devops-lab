#!/bin/bash
set -euo pipefail

if [ $# -lt 1 ]; then
    echo "usage: $0 FILE" >&2
    exit 2
fi
file=$1

if [ ! -f "$file" ]; then
    echo "Error: file '$file' not found" >&2
    exit 2
fi

total=0
ok=0 

while IFS= read -r line; do
    [ -z "$line" ] && continue
    [[ $line == "#"* ]] && continue
    total=$((total + 1))
    code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$line") || true
    if [ "$code" -ge 200 ] && [ "$code" -lt 400 ]; then
        echo "OK $code $line"
        ok=$((ok + 1))
    else
        echo "FAIL $code $line"
    fi
done < "$file"


echo "$ok/$total ok"

if [[ "$ok" -eq "$total" ]]; then
    exit 0
else
    exit 1
fi