"""Route deduplicated candidate JSON from stdin before constructing report/fix exports."""
import json, sys

def route(data):
    mode = data.get('review_mode','standard')
    if mode not in ('standard','full'):
        raise ValueError('review_mode')
    main, folded, seen = [], [], set()
    for row in data['items']:
        key = row['finding_id']
        if not isinstance(key,str) or not key.strip() or key in seen:
            raise ValueError('missing or duplicate ID')
        seen.add(key)
        if type(row['code_only_accessibility']) is not bool:
            raise ValueError('explicit Boolean required')
        (folded if mode=='standard' and row['code_only_accessibility'] else main).append(row)
    return dict(main=main, detail_only=folded, N=len(main), A=len(folded))

if __name__ == '__main__':
    json.dump(route(json.load(sys.stdin)),sys.stdout,ensure_ascii=False,indent=2)
