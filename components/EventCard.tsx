import Image from "next/image";
import Link from "next/link";
import React from "react";
import locationsrc from "../icons/pin.svg";
import datesrc from "../icons/pin.svg";
import clocksrc from "../icons/pin.svg";
interface Props {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}
const EventCard = ({ title, image, slug, location, date, time }: Props) => {
  return (
    <Link href={`/events/${slug}`} id="event-card">
      <Image
        src={image}
        alt={title}
        width={410}
        height={300}
        className="poster"
      />
      <div className="flex flex-row gap-2">
        <Image alt="location" src={locationsrc} width={14} height={14} />
        <p>{location}</p>
      </div>
      <p className="title">{title}</p>

      <div className="datetime">
        <div>
          <Image alt="location" src={datesrc} width={14} height={14} />
          <p>{date}</p>
        </div>
        <div>
          <Image alt="location" src={clocksrc} width={14} height={14} />
          <p>{time}</p>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
