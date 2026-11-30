import type { Metadata } from 'next';
import { CtaBand } from '../../components/arrangement-sections';
import { LookupTag, Notes, Timetable, Zones } from '../../components/delivery-sections';
import { PageHead } from '../../components/page-head';
import { SameDayTag } from '../../components/same-day-tag';
import { TimeZoneNote } from '../../components/time-zone-note';
import { serviceArea } from '../../content/business';
import { deliveryZones } from '../../content/delivery';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Delivery & same-day cut-offs',
  description: `Flower delivery${serviceArea ? ` across ${serviceArea}` : ''}. Check the same-day cut-offs and ask us about your delivery.`,
  alternates: { canonical: absoluteUrl('/delivery/') },
};

// Delivery page copy. Zones, suburbs, cut-offs and closures live in content/delivery.ts.
export default function DeliveryPage() {
  return <>
    <PageHead eyebrow="Delivery" title={<>Out the door <em>by bike and van</em></>} aside={<SameDayTag className="w-[15rem]" idle twine={64} />}>
      <p>{serviceArea && <>We deliver across {serviceArea}. </>}Ask before the cut-off and your flowers can
        usually go out the same day once we confirm.</p>
    </PageHead>

    {deliveryZones.length > 0 && <>
      <LookupTag />

      <Zones>
        <Zones.Heading>The <em>bloom map</em></Zones.Heading>
        <Zones.Introduction>
          Check the delivery fee and same-day cut-off for your area.
        </Zones.Introduction>
      </Zones>
    </>}

    <Timetable>
      <Timetable.Heading>Same-day <em>cut-offs</em></Timetable.Heading>
      <Timetable.Introduction>
        After the cut-off we’ll suggest the next delivery day when we reply.
      </Timetable.Introduction>
      <TimeZoneNote />
    </Timetable>

    <Notes>
      <Notes.Heading>Good to <em>know</em></Notes.Heading>
      <Notes.Introduction>The small print, written large.</Notes.Introduction>
    </Notes>

    <CtaBand tone="sage">
      <CtaBand.Text>
        <CtaBand.Heading>Ready when <em>you are</em></CtaBand.Heading>
        <CtaBand.Introduction>Send the suburb, the day and what you’d like. We’ll reply with timing and the delivery fee.</CtaBand.Introduction>
      </CtaBand.Text>
      <CtaBand.Action>Send an order enquiry</CtaBand.Action>
    </CtaBand>
  </>;
}
