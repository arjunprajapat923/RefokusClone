import { Barchart } from "@/components/app/charts/barchart";
import {
  fetchCalendyUserData,
  fetchCompletedEvents,
  fetchCreatedEvents,
  fetchCreatedEventsByDate,
} from "@/lib/data";
import { getSession } from "@/lib/getSession";
import { notFound, redirect } from "next/navigation";
import { InfoIcon } from "lucide-react";
import { HorizontalBarChart } from "@/components/app/charts/horizontal-barchart";
import { DashboardRadialChart } from "@/components/app/charts/radial-chart";
import { DashboardAreaChart } from "@/components/app/charts/area-chart";

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const accessToken = searchParams.token as string | undefined;
  const session = await getSession();

  if (!session?.user?.email) {
    redirect("/login");
  }

  // Data starting and endpoint will change automatically
  const [startDate, endDate] = formatDateRange();

  const userData = await fetchCalendyUserData(accessToken as string);
  const { resource } = userData;

  if (!resource.uri) {
    notFound();
  }

  const completedEvents = await fetchCompletedEvents(
    resource.uri,
    accessToken as string,
    startDate,
    endDate,
  );
  const createdEvents = await fetchCreatedEvents(
    resource.uri,
    accessToken as string,
  );
  const listOfEvents = await fetchCreatedEventsByDate(
    resource.uri,
    accessToken as string,
    new Date(startDate),
    new Date(endDate),
  );

  // Check if any of the fetched data arrays are empty or undefined
  if (
    !completedEvents?.collection?.length &&
    !createdEvents?.collection?.length &&
    !listOfEvents?.collection?.length
  ) {
    return (
      <main className="min-h-screen pt-16">
        <section className="p-5 sm:py-10 ">
          <p className="text-3xl font-normal">Dashboard</p>
        </section>
        <section className="p-5">
          <p className="text-lg text-center">
            No data found for the selected date range.
          </p>
        </section>
      </main>
    );
  }

  // Prepare data for display
  const numberOfCreatedEvents = createdEvents.collection?.length || 0;
  const numberOfCompletedEvents = completedEvents.collection?.length || 0;

  return (
    <main className="min-h-screen pt-16">
      <section className="p-5 sm:py-10 ">
        <p className="text-3xl font-normal">Dashboard</p>
      </section>
      <section className="p-5 grid sm:grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-4">
        <div className="p-4 rounded border space-y-2 shadow-sm bg-white">
          <div className="flex items-center">
            <h2 className="text-sm sm:text-base font-medium">
              Total Created Events
            </h2>
            <InfoIcon className="w-4 h-4 ml-1" />
          </div>
          <p className="text-3xl font-semibold">{numberOfCreatedEvents}</p>
        </div>
        <div className="p-4 rounded border space-y-2 shadow-sm bg-white">
          <div className="flex items-center">
            <h2 className="text-sm sm:text-base font-medium">
              Completed Events
            </h2>
            <InfoIcon className="w-4 h-4 ml-1" />
          </div>
          <p className="text-3xl font-semibold">{numberOfCompletedEvents}</p>
        </div>
      </section>

      {/* Charts Section */}
      <section className="px-5 py-5 space-y-5">
        {listOfEvents.collection && listOfEvents.collection.length > 0 ? (
          <>
            <HorizontalBarChart
              events={listOfEvents.collection}
              startDate={new Date(startDate)}
              endDate={new Date(endDate)}
            />
            <div className="grid md:grid-cols-2 gap-10 py-5">
              <DashboardRadialChart
                events={listOfEvents.collection}
                startDate={new Date(startDate)}
                endDate={new Date(endDate)}
              />
              <DashboardAreaChart data={listOfEvents.collection} />
            </div>
          </>
        ) : (
          <p className="text-lg text-center">
            No events found for the selected date range.
          </p>
        )}
      </section>
    </main>
  );
}

function formatDateRange() {
  const today = new Date();
  let day = parseInt(today.getDate().toString());
  const firstDayLastMonth = new Date(
    today.getFullYear(),
    today.getMonth() - 1,
    day,
  );

  // Get the last day of last month
  const lastDayLastMonth = new Date(today.getFullYear(), today.getMonth(), day);

  // Format the dates
  const startDate = firstDayLastMonth.toISOString().split("T")[0];
  const endDate = lastDayLastMonth.toISOString().split("T")[0];

  return [startDate, endDate];
}

function formatLastSevenDays() {
  const today = new Date();

  // Calculate the start date (7 days ago)
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - 6); // Start from 6 days ago to include today

  // Format the dates
  const formattedStartDate = startDate.toISOString().split("T")[0]; // e.g., "2024-09-20"
  const formattedEndDate = today.toISOString().split("T")[0]; // e.g., "2024-09-27"

  return [formattedStartDate, formattedEndDate];
}
