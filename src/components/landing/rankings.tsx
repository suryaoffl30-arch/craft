'use client';

import {
    ArrowUpDown
} from "lucide-react"
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useState } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Company } from '@/lib/types';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Badge } from "../ui/badge";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";


const getLogoUrl = (logoId: string) => {
    return PlaceHolderImages.find(img => img.id === logoId)?.imageUrl || '';
}

export const columns: ColumnDef<Company>[] = [
    {
      accessorKey: "rank",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Rank
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
      },
      cell: ({ row }) => <div className="pl-4 font-medium">{row.getValue("rank")}</div>,
    },
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
            <Image 
                src={getLogoUrl(row.original.logoUrl as string)} 
                alt={`${row.getValue("name")} logo`}
                width={40}
                height={40}
                className="rounded-full"
                data-ai-hint="logo"
            />
            <span className="font-semibold">{row.getValue("name")}</span>
        </div>
      ),
    },
    {
        accessorKey: "marketCap",
        header: ({ column }) => {
            return (
              <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
              >
                Market Cap
                <ArrowUpDown className="ml-2 h-4 w-4" />
              </Button>
            )
          },
        cell: ({ row }) => <div>{row.getValue("marketCap")}</div>,
    },
    {
        accessorKey: "price",
        header: "Price",
        cell: ({ row }) => <div>{row.getValue("price")}</div>,
    },
    {
        accessorKey: "workforce",
        header: "Workforce",
        cell: ({ row }) => <div>{row.getValue("workforce")}</div>,
    },
    {
      accessorKey: "country",
      header: "Country",
      cell: ({ row }) => <div>{row.getValue("country")}</div>,
    },
    {
        id: "actions",
        cell: ({ row }) => {
          const company = row.original
     
          return (
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="ghost">View</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-3">
                            <Image 
                                src={getLogoUrl(company.logoUrl as string)} 
                                alt={`${company.name} logo`}
                                width={40}
                                height={40}
                                className="rounded-full"
                                data-ai-hint="logo"
                            />
                           {company.name}
                        </DialogTitle>
                        <DialogDescription>
                            {company.description}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                       <div>
                           <h4 className="font-semibold mb-2">Top Roles</h4>
                           <div className="flex flex-wrap gap-2">
                               {company.topRoles?.map(role => <Badge key={role} variant="secondary">{role}</Badge>)}
                           </div>
                       </div>
                       <div>
                           <h4 className="font-semibold mb-2">Top Skills</h4>
                           <div className="flex flex-wrap gap-2">
                               {company.requiredSkills?.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                           </div>
                       </div>
                    </div>
                    <Button asChild>
                        <Link href="/signup">
                            Analyze this company's skills <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </DialogContent>
            </Dialog>
          )
        },
      },
  ]

function CompanyTable({ data, countryFilter, setCountryFilter }: { data: Company[], countryFilter: string, setCountryFilter: (value: string) => void}) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const filteredData = countryFilter === 'All' ? data : data.filter(c => c.country === countryFilter);

  const table = useReactTable({
    data: filteredData,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
  })

  return (
    <div className="w-full">
        <div className="flex items-center py-4">
        <Select value={countryFilter} onValueChange={setCountryFilter}>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a country" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="All">All Countries</SelectItem>
                <SelectItem value="USA">USA</SelectItem>
                <SelectItem value="UK">UK</SelectItem>
                <SelectItem value="Canada">Canada</SelectItem>
                <SelectItem value="Germany">Germany</SelectItem>
            </SelectContent>
        </Select>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredRowModel().rows.length} of{" "}
          {data.length} companies showing.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}


export default function Rankings() {
    const firestore = useFirestore();
    const companiesQuery = useMemoFirebase(() => collection(firestore, 'companies'), [firestore]);
    const { data: companies, isLoading } = useCollection<Company>(companiesQuery);
    const [countryFilter, setCountryFilter] = useState('All');
    const categories = ['Technology', 'Finance', 'Healthcare'];
    
  return (
    <section id="rankings" className="py-12 md:py-20 lg:py-24 bg-secondary">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Live Company Rankings
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl">
                Explore top companies by country and category, with live market data.
            </p>
        </div>
        {isLoading ? (
            <div>Loading...</div>
        ) : (
        <Tabs defaultValue="country" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:w-[400px] mx-auto mb-8">
            <TabsTrigger value="country">By Country</TabsTrigger>
            <TabsTrigger value="category">By Category</TabsTrigger>
          </TabsList>
          <TabsContent value="country">
            <CompanyTable data={companies || []} countryFilter={countryFilter} setCountryFilter={setCountryFilter} />
          </TabsContent>
          <TabsContent value="category">
            <Tabs defaultValue={categories[0]} className="w-full" orientation="vertical">
                <div className="grid md:grid-cols-4 gap-8">
                    <TabsList className="grid grid-cols-3 md:grid-cols-1 md:h-auto w-full">
                        {categories.map(category => (
                             <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                        ))}
                    </TabsList>
                    <div className="md:col-span-3">
                        {categories.map(category => (
                            <TabsContent key={category} value={category}>
                                <CompanyTable data={(companies || []).filter(c => c.category === category)} countryFilter="All" setCountryFilter={() => {}} />
                            </TabsContent>
                        ))}
                    </div>
                </div>
            </Tabs>
          </TabsContent>
        </Tabs>
        )}
      </div>
    </section>
  );
}
