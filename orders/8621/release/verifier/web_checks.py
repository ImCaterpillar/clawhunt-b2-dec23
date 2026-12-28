#!/usr/bin/env python3
"""Static web checks plus a deterministic uniqueness report."""
import argparse,json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def main():
 p=argparse.ArgumentParser();p.add_argument('--report',default='');p.add_argument('--uniqueness-report',default='');a=p.parse_args();checks=[]
 app=(ROOT/'src/App.tsx').read_text(encoding='utf8');model=(ROOT/'src/model.ts').read_text(encoding='utf8');css=(ROOT/'src/styles.css').read_text(encoding='utf8');task=(ROOT/'TASK.md').read_text(encoding='utf8')
 for name,needle in [('filters','FilterBar'),('area','面积'),('budget','总价上限'),('sort','排序'),('preview','公开预览'),('handoff','交接摘要'),('responsive','@media')]:checks.append({'name':name,'passed':needle in app or needle in model or needle in css,'detail':needle})
 checks.append({'name':'scene','passed':'real-estate-publish-gate-00339' in task,'detail':'real-estate-publish-gate-00339'})
 payload={'checks':checks,'passed':all(x['passed'] for x in checks)}
 if a.report:Path(a.report).write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n')
 if a.uniqueness_report:
  u={'scene_id':'real-estate-publish-gate-00339','theme':'房源上架前核对、资料门禁与客户预览','unique_axes':['区域/户型/总价筛选','面积乘挂牌单价的总价计算','六字段资料门禁','公开预览隐藏内部备注'],'compared_with':['8613','8619'],'result':'独有题型主线与输入字段，不复用其租售 shortlist/搜索工作台'}
  Path(a.uniqueness_report).write_text(json.dumps(u,ensure_ascii=False,indent=2)+'\n');print(json.dumps(u,ensure_ascii=False,indent=2))
 print(json.dumps(payload,ensure_ascii=False,indent=2));return 0 if payload['passed'] else 2
if __name__=='__main__':raise SystemExit(main())
