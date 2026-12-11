/* ICBM2009c-Sym representative positions. A JHU group prior from two local
   registrations was checked against the displayed raw slice labels and native
   tissue probabilities. This is NOT a brainstem-specific registration, an
   individual trajectory, or the pyramidal decussation. No interpolation. */
(function(){
  const rows='-1,-20,-17,85;-4,-20,-17,85;-6,-19,-17,85;-9,-18,-17,85;-12,-16,-18,85;-14,-15,-18,85;-15,-14,-20,85;-17,-13,-19,85;-18,-12,-20,85;-20,-12,-21,85;-21,-11,-23,85;-22,-11,-23,85;-23,-11,-22,85;-25,-10,-24,85;-26,-10,-24,85;-27,-10,-24,85;-28,-10,-23,85;-29,-10,-23,85;-30,-9,-25,85;-31,-9,-25,85;-32,-9,-25,85;-33,-9,-25,85;-34,-9,-25,85;-35,-9,-25,85;-36,-8,-26,85;-37,-8,-26,85;-38,-8,-27,85;-39,-8,-27,85;-40,-7,-27,85;-41,-7,-28,85;-42,-7,-28,85;-43,-6,-29,85;-44,-6,-29,85;-45,-5,-29,85;-46,-5,-30,85;-47,-4,-30,85;-48,-4,-30,85;-49,-4,-30,85;-50,-4,-30,85;-51,-4,-31,85;-52,-4,-31,85;-53,-4,-31,85;-54,-4,-31,49;-55,-3,-32,85;-56,-3,-33,85;-57,-3,-33,85;-58,-3,-33,85;-59,-3,-34,85;-60,-3,-35,85;-62,-3,-36,85;-63,-3,-37,85';
  window.Mode2CSTBrainstem=Object.freeze(Object.fromEntries(rows.split(';').map(row=>{
    const [z,X,Y,p]=row.split(',').map(Number);
    const region=z>=-20?'peduncle-corridor':z>=-47?'ventral-brainstem':'pyramid-corridor';
    const ja=region==='peduncle-corridor'?'大脳脚付近':region==='ventral-brainstem'?'脳幹腹側':'延髄錐体付近';
    const en=region==='peduncle-corridor'?'Cerebral peduncle vicinity':region==='ventral-brainstem'?'Ventral brainstem':'Medullary pyramid vicinity';
    return [z,{x:127.5-X,y:109.5-Y,r:p/100,ras:[X,Y,z],region,ja,en,description:'集団の拡散アトラスと白質を照合した代表位置です。実測の線維束境界や3Dからの投影ではありません。'}];
  })));
})();
