"use client"
import { generateBreadCrumbs } from '@/lib/utils'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

import {
    Breadcrumb,
    BreadcrumbEllipsis,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { useIsMobile } from "@/hooks/use-mobile"

const ITEMS_TO_DISPLAY = 3

const BreadCrumbs = () => {
  const pathname = usePathname()
  const breadCrumbs = generateBreadCrumbs(pathname)
  const [open, setOpen] = useState(false)
  const isDesktop = !useIsMobile()

  if (!breadCrumbs.length) return null

  const total = breadCrumbs.length
  const shouldCollapse = total > ITEMS_TO_DISPLAY

  // Always show first crumb separately
  const firstCrumb = breadCrumbs[0]
  const lastCrumbs = shouldCollapse
    ? breadCrumbs.slice(total - (ITEMS_TO_DISPLAY - 1))
    : breadCrumbs.slice(1) // exclude the first crumb here
  const middleCrumbs = shouldCollapse
    ? breadCrumbs.slice(1, total - (ITEMS_TO_DISPLAY - 1))
    : []

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {/* First crumb */}
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href={firstCrumb.href ?? "/"}>{firstCrumb.label}</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {(middleCrumbs.length > 0 || lastCrumbs.length > 0) && (
          <BreadcrumbSeparator />
        )}

        {/* Collapsed middle */}
        {middleCrumbs.length > 0 && (
          <>
            <BreadcrumbItem>
              {isDesktop ? (
                <DropdownMenu open={open} onOpenChange={setOpen}>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="flex items-center gap-1"
                      aria-label="Toggle menu"
                    >
                      <BreadcrumbEllipsis className="size-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    {middleCrumbs.map((item) => (
                      <div key={item.href ?? item.label} className="px-2 py-1">
                        <Link href={item.href ?? "#"}>{item.label}</Link>
                      </div>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Drawer open={open} onOpenChange={setOpen}>
                  <DrawerTrigger asChild>
                    <button aria-label="Toggle Menu">
                      <BreadcrumbEllipsis className="h-4 w-4" />
                    </button>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader className="text-left">
                      <DrawerTitle>Navigate to</DrawerTitle>
                      <DrawerDescription>
                        Select a page to navigate to.
                      </DrawerDescription>
                    </DrawerHeader>
                    <div className="grid gap-1 px-4">
                      {middleCrumbs.map((item) => (
                        <Link
                          key={item.href ?? item.label}
                          href={item.href ?? "#"}
                          className="py-1 text-sm"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <DrawerFooter className="pt-4">
                      <DrawerClose asChild>
                        <Button variant="outline">Close</Button>
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              )}
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </>
        )}

        {/* Last crumbs */}
        {lastCrumbs.map((item, idx) => {
          const isLast = idx === lastCrumbs.length - 1
          return (
              <React.Fragment key={item.href ?? `${item.label}-${idx}`}>
            <BreadcrumbItem>
              {item.href && !item.current && !isLast ? (
                <>
                  <BreadcrumbLink
                    asChild
                    className="max-w-20 truncate md:max-w-none"
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </BreadcrumbLink>
                  {/* <BreadcrumbSeparator /> */}
                </>
              ) : item.href && !item.current && isLast ? (
                <BreadcrumbLink
                  asChild
                  className="max-w-20 truncate md:max-w-none"
                >
                  <Link href={item.href}>{item.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className="max-w-20 truncate md:max-w-none">
                  {item.label}
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>
             {!isLast && <BreadcrumbSeparator />}
            </React.Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
export default BreadCrumbs