import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { LogOut, UserCheck, UserX } from 'lucide-react';
import { logout } from '../actions';

// Mock data for pending drivers
const pendingDrivers = [
  { id: '1', name: 'John Doe', email: 'john.d@example.com', date: '2024-05-20' },
  { id: '2', name: 'Jane Smith', email: 'jane.s@example.com', date: '2024-05-19' },
  { id: '3', name: 'Sam Wilson', email: 'sam.w@example.com', date: '2024-05-18' },
];

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl font-bold">Admin Panel</CardTitle>
              <CardDescription>Review and manage driver registration requests.</CardDescription>
            </div>
            <form action={logout}>
              <Button variant="ghost" size="icon" aria-label="Logout">
                <LogOut className="h-5 w-5" />
              </Button>
            </form>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Driver Name</TableHead>
                <TableHead className="hidden sm:table-cell">Email</TableHead>
                <TableHead className="hidden md:table-cell">Registration Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingDrivers.map((driver) => (
                <TableRow key={driver.id}>
                  <TableCell>
                    <div className="font-medium">{driver.name}</div>
                    <div className="text-sm text-muted-foreground sm:hidden">{driver.email}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{driver.email}</TableCell>
                  <TableCell className="hidden md:table-cell">{driver.date}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="icon">
                      <UserCheck className="h-4 w-4 text-green-500" />
                      <span className="sr-only">Approve</span>
                    </Button>
                    <Button variant="destructive" size="icon">
                      <UserX className="h-4 w-4" />
                       <span className="sr-only">Reject</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {pendingDrivers.length === 0 && (
             <div className="text-center p-8 text-muted-foreground">
                No pending driver requests.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
