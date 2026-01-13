'use client';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Inquiry } from '@/types/inquiry';
import { useInquiriesStore } from '@/store/inquiryStore';
import { PhaseSelect } from './PhaseSelect';
import { Loader } from '@/components/ui/Loader';

interface Props {
    inquiry: Inquiry | null;
    open: boolean;
    onClose: () => void;
}

export const InquiryDetailModal = ({ inquiry, open, onClose }: Props) => {
    const moveInquiry = useInquiriesStore(
        (s) => s.moveInquiryOptimistic
    );


    if (!inquiry) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader />
            </div>
        );
    }

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>{inquiry.clientName}</DialogTitle>
                </DialogHeader>

                <div className="space-y-3 text-sm">
                    <div><b>Contact:</b> {inquiry.contactPerson}</div>
                    <div><b>Event Type:</b> {inquiry.eventType}</div>
                    <div><b>Event Date:</b> {inquiry.eventDate}</div>
                    <div><b>Guests:</b> {inquiry.guestCount}</div>
                    <div><b>Potential Value:</b> CHF {inquiry.potentialValue.toLocaleString()}</div>

                    <div>
                        <b>Hotels:</b>
                        <ul className="list-disc pl-5">
                            {inquiry.hotels.map((hotel) => (
                                <li key={hotel}>{hotel}</li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <b>Notes:</b>
                        <p className="text-gray-600">{inquiry.notes}</p>
                    </div>

                    <div>
                        <b>Phase</b>
                        <PhaseSelect
                            value={inquiry.phase}
                            onChange={(phase) => moveInquiry(inquiry.id, phase)}
                        />
                    </div>

                    <div className="text-xs text-gray-400">
                        Created: {new Date(inquiry.createdAt).toLocaleString()} <br />
                        Updated: {new Date(inquiry.updatedAt).toLocaleString()}
                    </div>
                </div>

                <div className="flex justify-end">
                    <Button className='mt-4' size='sm' variant="outline" onClick={onClose}>
                        Close
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};
