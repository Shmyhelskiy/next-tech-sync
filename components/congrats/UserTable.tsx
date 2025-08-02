'use client'
import { FC, useState } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
import { Participant } from "@/types/types";
import { ArrowDownUp } from 'lucide-react';

type UserTableProps = {
  data: Participant[];
}

export enum UserField {
  Id = "id",
  Name = "name",
  Rank = "rank",
  Time = "time",
}

function sortedBy(data: Participant[], field: UserField = UserField.Rank): Participant[] {
  const result = [...data];

  switch (field) {
    case UserField.Time:
      result.sort((a, b) => Number(a.time) - Number(b.time));
      break;
    case UserField.Name:
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case UserField.Rank:
    default:
      result.sort((a, b) => a.rank - b.rank);
      break;
  }

  return result;
}

const UserTable: FC<UserTableProps> = ({data}) => {
  const [sortField, setSortField] = useState<UserField>(UserField.Rank);

   const sortedData = sortedBy(data, sortField);

  return (
    <Table>
        <TableCaption>List of result</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">
              <div className="flex items-center gap-2">
                <span>Rank</span> 
                <ArrowDownUp 
                size={16} 
                className="cursor-pointer"
                onClick={() => setSortField(UserField.Rank)}
                />
              </div>
            </TableHead>
            <TableHead>
              <div className="flex items-center gap-2">
                <span>Name</span> 
                <ArrowDownUp 
                  size={16} 
                  className="cursor-pointer"
                  onClick={() => setSortField(UserField.Name)}
                />
              </div>
            </TableHead>
            <TableHead>
              <div className="flex items-center gap-2 justify-end">
                <span>Time</span> 
                <ArrowDownUp 
                  size={16} 
                  className="cursor-pointer"
                  onClick={() => setSortField(UserField.Time)}
                />
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedData.map((participant) => (
            <TableRow key={participant.id}>
              <TableCell className="font-medium">{participant.rank}</TableCell>
              <TableCell>{participant.name}</TableCell>
              <TableCell className="text-right">{participant.time}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
  )
}

export default UserTable