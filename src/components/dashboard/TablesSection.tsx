import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const recentBookings = [
  {
    id: "BK-001",
    customer: "Alice Johnson",
    tour: "Guangzhou City Explorer",
    date: "2024-01-15",
    status: "confirmed",
    amount: "$1,250"
  },
  {
    id: "BK-002", 
    customer: "Bob Chen",
    tour: "Beijing Heritage Tour",
    date: "2024-01-18",
    status: "pending",
    amount: "$2,100"
  },
  {
    id: "BK-003",
    customer: "Emma Wilson",
    tour: "Shenzhen Modern Adventure",
    date: "2024-01-20",
    status: "confirmed",
    amount: "$1,800"
  },
  {
    id: "BK-004",
    customer: "David Li",
    tour: "Foshan Cultural Journey",
    date: "2024-01-22",
    status: "cancelled",
    amount: "$950"
  },
  {
    id: "BK-005",
    customer: "Sarah Parker",
    tour: "Pearl River Delta Tour",
    date: "2024-01-25",
    status: "confirmed",
    amount: "$3,200"
  }
];

const upcomingTours = [
  {
    tour: "Guangzhou Food & Culture",
    date: "2024-02-01", 
    duration: "3 days",
    capacity: 20,
    booked: 15,
    available: 5
  },
  {
    tour: "Beijing Imperial Heritage",
    date: "2024-02-05",
    duration: "5 days", 
    capacity: 12,
    booked: 10,
    available: 2
  },
  {
    tour: "Shenzhen Innovation Tour",
    date: "2024-02-08",
    duration: "2 days",
    capacity: 16,
    booked: 16,
    available: 0
  },
  {
    tour: "Foshan Martial Arts Experience",
    date: "2024-02-12",
    duration: "4 days",
    capacity: 18,
    booked: 8,
    available: 10
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "confirmed":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Confirmed</Badge>;
    case "pending":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>;
    case "cancelled":
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Cancelled</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

const getAvailabilityBadge = (available: number) => {
  if (available === 0) {
    return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Full</Badge>;
  } else if (available <= 3) {
    return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Limited</Badge>;
  } else {
    return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Available</Badge>;
  }
};

export const TablesSection = () => {
  return (
    <div className="space-y-8">
      {/* Recent Bookings Table */}
      <Card className="travel-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Recent Bookings</CardTitle>
          <CardDescription>Latest customer bookings and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Tour</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentBookings.map((booking) => (
                <TableRow key={booking.id} className="hover:bg-accent/50">
                  <TableCell className="font-mono text-sm">{booking.id}</TableCell>
                  <TableCell className="font-medium">{booking.customer}</TableCell>
                  <TableCell>{booking.tour}</TableCell>
                  <TableCell className="text-muted-foreground">{booking.date}</TableCell>
                  <TableCell>{getStatusBadge(booking.status)}</TableCell>
                  <TableCell className="text-right font-semibold">{booking.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Upcoming Tours Table */}
      <Card className="travel-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Upcoming Tours</CardTitle>
          <CardDescription>Tours scheduled for the next 30 days</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tour Name</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Booked/Capacity</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {upcomingTours.map((tour, index) => (
                <TableRow key={index} className="hover:bg-accent/50">
                  <TableCell className="font-medium">{tour.tour}</TableCell>
                  <TableCell className="text-muted-foreground">{tour.date}</TableCell>
                  <TableCell>{tour.duration}</TableCell>
                  <TableCell>
                    <span className="font-medium">{tour.booked}</span>
                    <span className="text-muted-foreground">/{tour.capacity}</span>
                  </TableCell>
                  <TableCell>{getAvailabilityBadge(tour.available)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};