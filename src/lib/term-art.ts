// Small drawings beside glossary terms that are easier to see than read. Colors come from .term-art in guide.css: f pale, b blue, w white, n no fill.
const cone='<path class="f" d="',end='</svg>'
const art=(inner:string)=>'<svg class="term-art" viewBox="0 0 96 64" aria-hidden="true" focusable="false">'+inner+end
const mic=(x:number,y:number)=>`<circle class="b" cx="${x}" cy="${y}" r="6"/>`
export const termArt:Record<string,string>={
 'term-xlr':art('<circle class="f" cx="48" cy="32" r="25"/><circle class="w" cx="48" cy="32" r="18"/><circle class="b" cx="40" cy="27" r="3"/><circle class="b" cx="56" cy="27" r="3"/><circle class="b" cx="48" cy="41" r="3"/><path d="M43 7h10"/>'),
 'term-hdmi':art('<path class="f" d="M14 18h68v16l-9 13H23l-9-13z"/><path class="b" d="M26 27h44v6H26z"/>'),
 'term-usb-c':art('<rect class="f" x="16" y="19" width="64" height="26" rx="13"/><rect class="b" x="28" y="29" width="40" height="6" rx="3"/>'),
 'term-displayport':art('<path class="f" d="M14 17h68v30H26L14 36z"/><path class="b" d="M28 28h42v6H28z"/>'),
 'term-bnc':art('<path class="n" d="M12 32h14"/><rect class="f" x="26" y="14" width="34" height="36" rx="4"/><path class="n" d="M35 14v36M44 14v36"/><rect class="w" x="60" y="20" width="16" height="24" rx="2"/><path class="b" d="M76 30h8v4h-8z"/>'),
 'term-rca':art('<path class="n" d="M8 32h12"/><rect class="b" x="20" y="22" width="26" height="20" rx="4"/><rect class="f" x="46" y="18" width="18" height="28" rx="2"/><path class="w" d="M64 28h20v8H64z"/>'),
 'term-ts-and-trs':art('<rect class="b" x="6" y="10" width="26" height="14" rx="3"/><path class="f" d="M32 13h46l8 4-8 4H32z"/><path class="n" d="M70 13v8"/><rect class="b" x="6" y="40" width="26" height="14" rx="3"/><path class="f" d="M32 43h46l8 4-8 4H32z"/><path class="n" d="M70 43v8M58 43v8"/>'),
 'term-cardioid':art(cone+'M48 46C18 58 14 10 48 10s30 48 0 36z"/>'+mic(48,42)),
 'term-omnidirectional':art('<circle class="f" cx="48" cy="32" r="26"/>'+mic(48,32)),
 'term-shotgun-microphone':art(cone+'M50 32L92 14v36z"/><rect class="b" x="8" y="27" width="46" height="10" rx="5"/><path d="M32 27v10M39 27v10M46 27v10"/>'),
 'term-handheld-microphone':art('<g transform="rotate(-35 48 32)"><path class="b" d="M44 26l40 3v6l-40 3z"/><circle class="f" cx="33" cy="32" r="13"/><path class="n" d="M22 26h22M22 38h22M33 19v26"/></g>'),
 'term-gooseneck-microphone':art('<path class="n" d="M34 54C34 20 48 14 66 16"/><rect class="b" x="64" y="10" width="20" height="11" rx="5"/><rect class="f" x="20" y="52" width="28" height="8" rx="2"/>'),
 'term-line-array':art('<path class="n" d="M50 8V2"/><path class="f" d="M34 8h32v10H34zM34 18h32v10H34zM34 28h32l-1 10-32-1zM33 37l32 1-3 10-31-4zM31 44l31 4-5 10-29-7z"/>'),
 'term-par-can':art(cone+'M34 24L90 6v52L34 40z"/><rect class="b" x="12" y="20" width="24" height="24" rx="4"/><path class="n" d="M24 20V8"/>'),
 'term-ellipsoidal-leko':art(cone+'M52 28L90 14v36L52 36z"/><path class="b" d="M8 24q10-8 20 0h24v16H28q-10 8-20 0z"/><path class="n" d="M30 24V10"/><ellipse class="w" cx="90" cy="32" rx="4" ry="18"/>'),
 'term-barn-doors':art('<rect class="f" x="32" y="18" width="32" height="28" rx="3"/><circle class="w" cx="48" cy="32" r="9"/><path class="b" d="M32 18l-6-14h44l-6 14zM32 46l-6 14h44l-6-14z"/><path class="w" d="M32 18L16 12v40l16-6zM64 18l16-6v40l-16-6z"/>'),
 'term-gobo':art('<circle class="b" cx="26" cy="32" r="16"/><path class="w" d="M26 21l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z"/><path class="f" d="M42 24L62 8v48L42 40z"/><path class="w" d="M76 14l5 13h13l-10 8 4 13-12-8-12 8 4-13-10-8h13z"/>'),
 'term-moving-head':art('<rect class="f" x="26" y="48" width="44" height="11" rx="3"/><path class="n" d="M32 48V26M64 48V26"/><rect class="b" x="36" y="10" width="24" height="30" rx="7" transform="rotate(28 48 26)"/><path class="n" d="M16 38a34 34 0 0 1-2-16M80 38a34 34 0 0 0 2-16"/>'),
 'term-cyclorama-cyc':art('<path class="f" d="M12 6h72v40H12z"/><path class="w" d="M12 46h72l8 12H4z"/><path class="b" d="M22 50h10v5H22zM43 50h10v5H43zM64 50h10v5H64z"/>'),
 'term-truss':art('<path class="f" d="M6 18h84v28H6z"/><path class="n" d="M6 46l14-28 14 28 14-28 14 28 14-28 14 28"/>'),
 'term-keystone':art('<path class="w" d="M20 10h56v44H20z" stroke-dasharray="4 4"/><path class="f" d="M12 10h72L74 54H22z"/>'),
 'term-letterbox-and-pillarbox':art('<rect class="b" x="4" y="14" width="42" height="36" rx="2"/><path class="w" d="M4 22h42v20H4z"/><rect class="b" x="52" y="14" width="42" height="36" rx="2"/><path class="w" d="M61 14h24v36H61z"/>'),
 'term-picture-in-picture-pip':art('<rect class="f" x="10" y="6" width="76" height="52" rx="3"/><rect class="b" x="54" y="34" width="26" height="18" rx="2"/><path class="n" d="M20 18h36M20 27h24"/>'),
 'term-edge-blending':art('<path class="f" d="M6 14h52v36H6z"/><path class="w" d="M38 14h52v36H38z"/><path class="b" d="M38 14h20v36H38z"/>')
}
