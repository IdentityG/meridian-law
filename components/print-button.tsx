'use client';
import {Printer} from 'lucide-react';
export function PrintButton({label}:{label:string}){return <button type="button" className="button button-dark print-button" onClick={()=>window.print()}>{label}<Printer size={19}/></button>}
