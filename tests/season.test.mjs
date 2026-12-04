import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';
const {outputText}=ts.transpileModule(readFileSync(new URL('../data/season.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ES2022}});
const {getSiteSeason}=await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
const at=date=>getSiteSeason(new Date(date),'auto');
test('holiday design begins in December and decorations end after Christmas in Eastern time',()=>{
 assert.equal(at('2026-12-01T04:59:59Z'),'classic');
 assert.equal(at('2026-12-01T05:00:00Z'),'christmas');
 assert.equal(at('2026-12-26T04:59:59Z'),'christmas');
 assert.equal(at('2026-12-26T05:00:00Z'),'december');
});
test('December specials end with December and never recur without approval',()=>{
 assert.equal(at('2027-01-01T04:59:59Z'),'december');
 assert.equal(at('2027-01-01T05:00:00Z'),'classic');
 assert.equal(at('2027-12-03T12:00:00Z'),'classic');
});
test('classic rollback and manual previews are explicit',()=>{
 assert.equal(getSiteSeason(new Date('2026-12-03'),'classic'),'classic');
 assert.equal(getSiteSeason(new Date('2027-02-01'),'christmas'),'christmas');
});
