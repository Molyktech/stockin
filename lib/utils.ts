import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { IBreadCrumbItem } from "./models"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function generateBreadCrumbs(pathname: string): IBreadCrumbItem[] {
  const breadcrumbs:IBreadCrumbItem[] = [];
  const pathParts = pathname.split("/").filter(Boolean)

  pathParts.forEach((part, index) => {
    const href = `/${pathParts.slice(0, index + 1).join("/")}`
    const label = part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, " ")
    
    const currentPath = index === pathParts.length - 1;
    breadcrumbs.push({ label, href, current:currentPath })
  })

  return breadcrumbs
}

//function 