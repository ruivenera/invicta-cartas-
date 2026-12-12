JSON.stringify(D.map(c=>({i:c.i,nm:c.nm,nk:c.nk,f:c.f,fn:(F[c.f]||{}).n,r:c.r,role:c.role,bio:c.bio,kind:c.kind||'',fem:FEM.has(c.nm),of:c.kind?'':ofKind(c),lk:c.lk})))
