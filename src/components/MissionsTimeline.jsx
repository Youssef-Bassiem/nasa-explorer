"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { Skeleton } from "./ui/Skeleton";

const getRandomDate = (yearOffset) => {
  const now = new Date();
  const randomMonth =
    yearOffset === 0 ? now.getMonth() : Math.floor(Math.random() * 12);
  const randomDay = Math.floor(Math.random() * 28) + 1; // Ensures a valid day

  const newDate = new Date(
    now.getFullYear() + yearOffset,
    randomMonth,
    randomDay,
  );

  return newDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};
// Mock data - in a real app, this would come from NASA's API
const missionsData = [
  {
    id: 1,
    name: "Artemis I",
    date: getRandomDate(-2),
    status: "Completed",
    description:
      "Uncrewed test flight of the Space Launch System and Orion spacecraft around the Moon.",
  },
  {
    id: 2,
    name: "Crew-6 Mission",
    date: getRandomDate(-1),
    status: "Completed",
    description:
      "SpaceX Crew Dragon mission to the International Space Station.",
  },
  {
    id: 3,
    name: "OSIRIS-REx Sample Return",
    date: getRandomDate(0),
    status: "Ongoing",
    description: "Return of samples from asteroid Bennu to Earth.",
  },
  {
    id: 4,
    name: "Artemis II",
    date: getRandomDate(2),
    status: "Upcoming",
    description:
      "First crewed mission of NASA's Artemis program, sending astronauts on a lunar flyby.",
  },
  {
    id: 5,
    name: "Europa Clipper",
    date: getRandomDate(5),
    status: "Upcoming",
    description:
      "Mission to study Jupiter's moon Europa, which may have conditions suitable for life.",
  },
];

export function MissionsTimeline() {
  const [missions, setMissions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load data when section comes into view
  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setMissions(missionsData);
        setIsLoading(0);
      }, 2200);

      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  // Create skeleton timeline items
  const skeletonItems = Array(5)
    .fill(0)
    .map((_, index) => (
      <div key={`skeleton-${index}`} className="relative">
        <Card className="border-l-4 border-l-gray-300">
          <CardContent className="mt-3 flex gap-4 p-6">
            <div className="flex flex-shrink-0 items-start pt-1">
              <div className="relative">
                <Skeleton className="h-12 w-12 rounded-full" />
              </div>
            </div>
            <div className="w-full flex-grow space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-5 w-24 rounded-full" />
              </div>
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </CardContent>
        </Card>
      </div>
    ));

  return (
    <section id="missions" className="scroll-mt-20">
      <h2 className="mb-4 text-2xl font-bold">
        SpaceX & NASA Missions Timeline
      </h2>
      <div className="relative space-y-6">
        {/* Main timeline vertical line */}
        <div className="absolute bottom-6 left-6 top-6 w-0.5 rounded-full bg-gradient-to-b from-primary/70 via-primary/50 to-primary/30" />

        {isLoading
          ? // Loading skeleton
            skeletonItems
          : missions.map((mission, index) => (
              <React.Fragment key={mission.id}>
                <div className="relative">
                  <Card
                    className={`border-l-4 ${
                      mission.status === "Completed"
                        ? "border-l-green-500"
                        : mission.status === "Ongoing"
                          ? "border-l-blue-500"
                          : "border-l-amber-500"
                    }`}
                  >
                    <CardContent className="mt-3 flex gap-4 p-6">
                      <div className="mt-1 flex flex-shrink-0 items-start">
                        {/* Timeline node with animation */}
                        <div className="relative">
                          <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-muted shadow-md">
                            <span className="font-bold">{mission.id}</span>
                            {/* Pulse animation for upcoming missions */}
                            {mission.status === "Upcoming" && (
                              <span className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-lg font-bold">{mission.name}</h3>
                          <Badge
                            variant={
                              mission.status === "Completed"
                                ? "outline"
                                : mission.status === "Ongoing"
                                  ? "secondary"
                                  : ""
                            }
                            className={`${
                              mission.status === "Completed"
                                ? "border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400"
                                : mission.status === "Ongoing"
                                  ? "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                                  : "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            }`}
                          >
                            {mission.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Launch Date: {mission.date}
                        </p>
                        <p className="mt-2 text-sm">{mission.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Connector dots between timeline items */}
                {index !== missions.length - 1 && (
                  <div className="absolute left-6 ml-[5.5px] flex h-6 flex-col items-center justify-between">
                    <div className="h-1 w-1 rounded-full bg-primary/60" />
                    <div className="h-1 w-1 rounded-full bg-primary/40" />
                    <div className="h-1 w-1 rounded-full bg-primary/20" />
                  </div>
                )}
              </React.Fragment>
            ))}
      </div>
    </section>
  );
}
