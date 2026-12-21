import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {loadServerEnvironment} from './config.mjs';
test('server env loading prefers deployment variables then local overrides',()=>{
 const root=mkdtempSync(join(tmpdir(),'portfolio-env-'));const keys=['PORTFOLIO_TEST_EXISTING','PORTFOLIO_TEST_LOCAL'];
 try{process.env.PORTFOLIO_TEST_EXISTING='deployment';writeFileSync(join(root,'.env.local'),'PORTFOLIO_TEST_EXISTING=local\nPORTFOLIO_TEST_LOCAL=local');writeFileSync(join(root,'.env'),'PORTFOLIO_TEST_LOCAL=base');loadServerEnvironment(root);assert.equal(process.env.PORTFOLIO_TEST_EXISTING,'deployment');assert.equal(process.env.PORTFOLIO_TEST_LOCAL,'local');}
 finally{for(const key of keys)delete process.env[key];rmSync(root,{recursive:true,force:true});}
});
