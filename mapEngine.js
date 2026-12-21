const tur = [[-16,16],[0,-16],[16,0]];
const dist = (q,r) => Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r));
const colorIds = ['cyan','lime','magenta','yellow','orange','red','blue','gray','purple'];

function collision(q,r,players,except,gap) {
    const radius = dist(q,r);
    if (radius > 89) return 'HQ would extend beyond the map';
    if (radius <= 18) return 'Keep the HQ clear of the restricted zone';
    if (tur.some(([a,b]) => dist(q-a,r-b)<5)) return 'Too close to a turret';
    if (players.some(([a,b],i) => i!==except && dist(q-a,r-b)<3+gap))
        return 'Too close to another HQ';
    return '';
}

function exportPlan(players,spacing) {
    const hqs = tur.map(([q,r],i) => ({
        q,r,s:-q-r,player:'TURRET '+(i+1),colorId:'red',isTurret:true
    }));
    for (const [q,r,player,id] of players)
        hqs.push({q,r,s:-q-r,player,colorId:colorIds[id],isTurret:false});
    return JSON.stringify({hqs,spacing});
}

function parsePlan(text) {
    const data = JSON.parse(text);
    if (!Array.isArray(data?.hqs) || !Number.isInteger(data.spacing) ||
        data.spacing<0 || data.spacing>10 || data.hqs.length>24571)
        throw Error('Expected an HQ list and a gap from 0 to 10.');
    const players = [];
    for (const item of data.hqs) {
        const {q,r,s,player,colorId,isTurret=false} = item ?? {};
        if (![q,r,s].every(Number.isSafeInteger) || q+r+s!==0 || typeof isTurret!=='boolean')
            throw Error('Invalid HQ coordinates or type.');
        if (isTurret) {
            if (!tur.some(([a,b])=>a===q && b===r)) throw Error('Unexpected turret location.');
            continue;
        }
        const id = colorIds.indexOf(colorId);
        if (typeof player!=='string' || !player.trim() || id<0) throw Error('Invalid name or marker color.');
        // The gap can change after placement. Reject physical overlap only.
        const error = collision(q,r,players,-1,0);
        if (error) throw Error(player+': '+error);
        players.push([q,r,player.trim(),id]);
    }
    return {players,spacing:data.spacing};
}
