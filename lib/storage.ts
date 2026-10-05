import fs from "fs/promises";import path from "path";
export interface StorageProvider{put(file:File):Promise<{url:string;name:string}>}
export class LocalStorageProvider implements StorageProvider{async put(file:File){const ext=(file.name.split('.').pop()||'bin').replace(/[^a-z0-9]/gi,'');const name=`${crypto.randomUUID()}.${ext}`;const dir=path.join(process.cwd(),'public','uploads');await fs.mkdir(dir,{recursive:true});await fs.writeFile(path.join(dir,name),Buffer.from(await file.arrayBuffer()));return {url:`/uploads/${name}`,name}}}
export class S3StorageProvider implements StorageProvider{async put(_file:File):Promise<{url:string;name:string}>{throw new Error("S3 provider is not configured")}}
export const storageProvider:StorageProvider=process.env.STORAGE_PROVIDER==="s3"?new S3StorageProvider():new LocalStorageProvider();
