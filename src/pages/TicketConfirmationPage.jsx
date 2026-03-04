import React, { useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Download, Share2, MapPin, Calendar, User, Phone, Mail, Users, Home, Printer } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const TicketConfirmationPage = () => {
    const { state } = useLocation();
    const ticketRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleDownloadPDF = async () => {
        const element = ticketRef.current;
        if (!element) return;

        try {
            // Create a canvas from the ticket element
            const canvas = await html2canvas(element, {
                scale: 2, // Higher scale for better quality
                useCORS: true, // Enable CORS to load images
                logging: false,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/png');

            // PDF configuration
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: 'a4'
            });

            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

            // Center vertically if needed
            const yPos = (pdf.internal.pageSize.getHeight() - pdfHeight) / 2;

            pdf.addImage(imgData, 'PNG', 0, yPos > 0 ? yPos : 0, pdfWidth, pdfHeight);
            pdf.save(`Ticket_${state.bookingId}.pdf`);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Failed to generate PDF. Please try again.');
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (!state) return <div className="pt-24 text-center">No ticket found.</div>;

    return (
        <div className="pt-24 pb-20 min-h-screen bg-slate-50">
            <style>
                {`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    #printable-ticket, #printable-ticket * {
                        visibility: visible;
                    }
                    #printable-ticket {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                    }
                    .no-print {
                        display: none !important;
                    }
                }
                `}
            </style>
            <div className="max-w-4xl mx-auto px-4">
                <div className="text-center mb-10 no-print">
                    <div className="inline-flex items-center justify-center p-4 bg-emerald-100 rounded-full mb-4 animate-bounce">
                        <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                    </div>
                    <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Booking Confirmed!</h1>
                    <p className="text-slate-500 text-lg">Your ticket is ready. We've sent a copy to your phone.</p>
                </div>

                {/* Digital Ticket Card */}
                <div
                    ref={ticketRef}
                    id="printable-ticket"
                    className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row max-w-3xl mx-auto"
                >
                    {/* Trip Side (Left on desktop) */}
                    <div className="md:w-2/5 relative h-48 md:h-auto overflow-hidden">
                        <img
                            src={state.tripImage}
                            alt={state.tripName}
                            className="w-full h-full object-cover"
                            crossOrigin="anonymous"
                        />
                        <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-[1px]"></div>
                        <div className="absolute bottom-6 left-6 text-white">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-primary-300">Destination</p>
                            <h3 className="text-2xl font-bold">{state.tripName}</h3>
                        </div>

                        {/* Cutout circles for ticket look (Desktop side) */}
                        <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-50"></div>
                    </div>

                    {/* Details Side (Right on desktop) */}
                    <div className="md:w-3/5 p-8 relative">
                        {/* Cutout circles for ticket look (Mobile top) */}
                        <div className="md:hidden absolute left-1/2 -top-4 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-50"></div>

                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Booking ID</p>
                                <h4 className="text-xl font-black text-primary-600 font-mono">{state.bookingId}</h4>
                            </div>
                            <div className="p-2 bg-slate-900 rounded-lg">
                                {/* Mock QR Code */}
                                <div className="w-12 h-12 border-2 border-white grid grid-cols-2 gap-0.5 p-0.5">
                                    <div className="bg-white"></div><div className="bg-white"></div>
                                    <div className="bg-white"></div><div className="border border-white"></div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Traveler Name</p>
                                <p className="font-bold text-slate-800 flex items-center gap-1">
                                    <User className="w-3.5 h-3.5 text-primary-500" /> {state.name}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number</p>
                                <p className="font-bold text-slate-800 flex items-center gap-1">
                                    <Phone className="w-3.5 h-3.5 text-primary-500" /> {state.phone}
                                </p>
                            </div>
                            <div className="space-y-1 col-span-2">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</p>
                                <p className="font-bold text-slate-800 flex items-center gap-1">
                                    <Mail className="w-3.5 h-3.5 text-primary-500" /> {state.email}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Registration ID</p>
                                <p className="font-bold text-slate-800 flex items-center gap-1">
                                    <span className="font-mono text-xs">{state.bookingId}</span>
                                </p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No. of Persons</p>
                                <p className="font-bold text-slate-800 flex items-center gap-1">
                                    <Users className="w-3.5 h-3.5 text-primary-500" /> {state.persons} Adults
                                </p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Travel Date</p>
                                <p className="font-bold text-slate-800 flex items-center gap-1">
                                    <Calendar className="w-3.5 h-3.5 text-primary-500" /> {state.travelDate}
                                </p>
                            </div>
                            <div className="space-y-1 col-span-2">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Amount Paid</p>
                                <p className="text-lg font-extrabold text-emerald-600">${state.totalPrice}</p>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-dashed border-slate-200 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            <span>Safe Travels!</span>
                            <span>TravelFlow Official</span>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-12 flex flex-wrap justify-center gap-4 no-print">
                    <button
                        onClick={handleDownloadPDF}
                        className="flex items-center gap-2 bg-white text-slate-700 px-6 py-3 rounded-2xl font-bold border border-slate-200 hover:bg-slate-50 transition-all shadow-sm"
                    >
                        <Download className="w-5 h-5" /> Download PDF
                    </button>
                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 bg-white text-slate-700 px-6 py-3 rounded-2xl font-bold border border-slate-200 hover:bg-slate-50 transition-all shadow-sm"
                    >
                        <Printer className="w-5 h-5" /> Print Ticket
                    </button>
                    <Link
                        to="/"
                        className="flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/30"
                    >
                        <Home className="w-5 h-5" /> Back Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default TicketConfirmationPage;
