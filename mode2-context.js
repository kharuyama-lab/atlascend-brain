/* Mode 2 anatomical context, intentionally separate from selected route side. */
(function(root){
 'use strict';
 function opacity(base,side,exempt,states,fade){
   // Incoming base is exact 0, shared fade, or 1 from the tissue control.
   // OFF from either control wins. A Fade at either level is applied once.
   if(!(base>0))return 0;
   const state=exempt?null:states?.[side];
   if(state==='off')return 0;
   if(state==='fade')return Math.min(1,Math.max(0,Number(fade)||0));
   return base;
 }
 root.Mode2Context=Object.freeze({opacity});
})(typeof window==='undefined'?globalThis:window);
