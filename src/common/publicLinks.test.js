import {safeHttpsLink} from './publicLinks';
test('untrusted feed links allow only plain HTTPS destinations',()=>{
 expect(safeHttpsLink('https://medium.com/@author/post')).toBe('https://medium.com/@author/post');
 for(const value of ['javascript:alert(1)','data:text/html,test','http://example.com','https://user:pass@example.com',null])expect(safeHttpsLink(value)).toBe('');
});
