"""Run actual MCP initialize/list_tools/call_tool over stdio; no app configuration edits."""
import asyncio,json,sys
from pathlib import Path
from datetime import datetime,timezone
from mcp import ClientSession,StdioServerParameters
from mcp.client.stdio import stdio_client
async def main():
    evidence={'checked_at':datetime.now(timezone.utc).isoformat(),'server':'https://github.com/mideind/icelandic-morphology-mcp','commit':'7277947405f7ffd90c0de3465a5d76fd73b84188','transport':'stdio','calls':[]}
    async with stdio_client(StdioServerParameters(command=sys.executable,args=['-m','icelandic_mcp.server'])) as (read,write):
        async with ClientSession(read,write) as session:
            await session.initialize()
            result=await session.list_tools();evidence['tools']=[t.name for t in result.tools]
            for name,args in [('get_variant',{'word':'hanga','word_class':'so','target_form':['GM','FH','NT','3P','ET']}),('get_variant',{'word':'hlakka','word_class':'so','target_form':['GM','FH','NT','1P','ET']}),('lookup_word',{'word':'hlökkum'}),('get_lemma',{'word':'hangir'})]:
                result=await session.call_tool(name,args);evidence['calls'].append({'tool':name,'arguments':args,'result':result.model_dump(mode='json')})
    dest=Path(__file__).resolve().parents[1]/'public/evidence/mcp-verification.json';dest.write_text(json.dumps(evidence,ensure_ascii=False,indent=2));print(json.dumps(evidence,ensure_ascii=False))
asyncio.run(main())
