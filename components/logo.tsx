import Link from "next/link";
export function Logo({admin=false}:{admin?:boolean}) { return <Link href={admin?"/admin":"/"} className="logo"><span className="logo-mark">V</span>VIMORA</Link>; }
