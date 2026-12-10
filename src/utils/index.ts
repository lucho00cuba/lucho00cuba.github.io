import fs from 'fs';
import path from 'path';
import { DEFAULT_FRONTMATTER } from '@/config'

export const readFileSync = (filePath: string) => {
  const _filePath = path.resolve(filePath);
  return fs.readFileSync(_filePath, 'utf-8');
}

export const readFileWeb = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  return await res.text();
};

export const ensureTitleIcon = (titleIcon?:string) => {
  if (!titleIcon) titleIcon = DEFAULT_FRONTMATTER.titleIcon
  let [ lightIcon, darkIcon = lightIcon ] = titleIcon?.split('|')
  return { light: lightIcon, dark: darkIcon }
}
