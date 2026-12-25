import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, CalendarCheck } from 'lucide-react';
import PageBanner from '../components/PageBanner';

export default function PoliciesPage() {
  const { pathname } = useLocation();

  const policiesData = {
    '/terms-and-conditions': {
      breadcrumb: 'Terms & Conditions',
      title: 'Terms & Conditions',
      subtitle: 'Guidelines governing purchases, gold purity standards, and services at Gayatri JewelleryBridal.',
      icon: ShieldCheck,
      updated: 'December 2026',
      sections: [
        {
          heading: '1. Purity & Hallmarking Guarantee',
          body: 'All 22K and 18K gold jewellery sold by Gayatri JewelleryBridal is 100% BIS Hallmarked with a unique HUID code. Every diamond piece is accompanied by an authentic IGI or GIA certification.',
        },
        {
          heading: '2. Pricing & Gold Rate Fluctuations',
          body: 'Product prices are calculated based on prevailing daily bullion rates, net gold weight, stone weight, making charges, and applicable 3% GST. Prices are locked only upon full payment or confirmed order booking.',
        },
        {
          heading: '3. Product Weight & Custom Orders',
          body: 'Since bridal jewellery is handcrafted, final net weight may vary by ±2% to 5%. Any difference in weight at the time of delivery will be adjusted transparently on your final invoice.',
        },
      ],
    },
    '/shipping-policy': {
      breadcrumb: 'Shipping Policy',
      title: 'Insured Shipping Policy',
      subtitle: '100% transit-insured, tamper-proof doorstep delivery across India.',
      icon: Truck,
      updated: 'December 2026',
      sections: [
        {
          heading: '1. Complimentary Insured Delivery',
          body: 'Every order placed on Gayatri JewelleryBridal is shipped free of charge across India via specialized secure logistics partners (Sequel / BVC Logistics) with 100% transit insurance until signed handover.',
        },
        {
          heading: '2. Dispatch & Delivery Timelines',
          body: 'Ready-to-ship jewellery is dispatched within 2–3 business days and delivered within 4–7 working days. Custom-crafted bridal sets require 15–21 working days for master artisan crafting.',
        },
        {
          heading: '3. Mandatory ID Verification at Delivery',
          body: 'For high-value shipments above ₹50,000, the recipient must present a valid government-issued photo ID (Aadhaar, PAN, or Passport) and OTP verification at the time of delivery.',
        },
      ],
    },
    '/cancellation-and-refund': {
      breadcrumb: 'Cancellation & Refund',
      title: 'Cancellation & Refund Policy',
      subtitle: 'Transparent order cancellation, 7-day return, and lifetime exchange terms.',
      icon: RotateCcw,
      updated: 'December 2026',
      sections: [
        {
          heading: '1. Order Cancellation',
          body: 'Orders can be cancelled within 24 hours of placement before dispatch for a 100% refund. Custom-engraved or made-to-order bridal jewellery cannot be cancelled once crafting has begun.',
        },
        {
          heading: '2. 7-Day Easy Return Policy',
          body: 'Unworn, unused jewellery in original tamper-evident packaging along with the original invoice and BIS/IGI certificates can be returned within 7 days of delivery for a full refund (excluding custom orders).',
        },
        {
          heading: '3. Lifetime Exchange & Buyback',
          body: 'We offer 0% deduction on 22K BIS Hallmarked gold value when exchanging old Gayatri Jewellerygold for new jewellery at any of our showrooms.',
        },
      ],
    },
    '/installment-plan-terms': {
      breadcrumb: 'Installment Plan Terms',
      title: 'Golden Heritage Installment Plan',
      subtitle: 'Plan your dream bridal jewellery with easy 11-month smart gold savings.',
      icon: CalendarCheck,
      updated: 'December 2026',
      sections: [
        {
          heading: '1. 11 + 1 Month Bridal Advantage',
          body: 'Pay fixed monthly installments (starting from ₹2,000/month) for 11 consecutive months, and Gayatri Jewellerycontributes up to 75%–100% of the 12th month installment value as a bridal bonus.',
        },
        {
          heading: '2. Redemption Rules',
          body: 'The accumulated amount plus bonus can be redeemed after completing 11 months against 22K gold or diamond jewellery at prevailing showroom gold rates. Cash refunds are not permitted under this scheme.',
        },
        {
          heading: '3. Missed Installments & Early Closure',
          body: 'Each monthly installment must be paid before the 10th of every month. In case of early closure before 11 months, customers can redeem only the paid principal amount for jewellery without the maturity bonus.',
        },
      ],
    },
  };

  const currentPolicy =
    policiesData[pathname] || policiesData['/terms-and-conditions'];
  const Icon = currentPolicy.icon;

  return (
    <>
      <PageBanner
        breadcrumb={currentPolicy.breadcrumb}
        title={currentPolicy.title}
        subtitle={currentPolicy.subtitle}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Quick Switcher Pills */}
    <div className="flex flex-wrap justify-center gap-2.5 mb-8">
 {/* Animated Sliding Pill Tabs with Icons */}
{(() => {
  const tabs = [
    { label: 'Terms & Conditions', path: '/terms-and-conditions', icon: ShieldCheck },
    { label: 'Shipping Policy', path: '/shipping-policy', icon: Truck },
    { label: 'Cancellation & Refund', path: '/cancellation-and-refund', icon: RotateCcw },
    { label: 'Installment Plan Terms', path: '/installment-plan-terms', icon: CalendarCheck },
  ];
  const activeIndex = Math.max(0, tabs.findIndex((t) => t.path === pathname));

  return (
    <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white/85 backdrop-blur-md p-1.5 rounded-2xl border border-[#d4af37]/40 shadow-sm mb-8 gap-1">
      {/* Desktop Sliding Maroon Active Background Pill */}
      <div
        className="hidden lg:block absolute top-1.5 bottom-1.5 w-[calc(25%-6px)] bg-[#801818] border border-[#d4af37]/50 rounded-xl shadow-md transition-all duration-300 ease-out"
        style={{
          transform: `translateX(calc(${activeIndex * 100}% + ${activeIndex * 4}px))`,
        }}
      />

      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = pathname === tab.path;
        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={`relative z-10 py-2.5 px-3 text-center rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 flex items-center justify-center gap-2 ${
              isActive
                ? 'bg-[#801818] lg:bg-transparent text-[#F6E299]'
                : 'text-[#111111] hover:text-[#801818]'
            }`}
          >
            <Icon size={15} className="shrink-0" />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
})()}

</div>

        {/* Policy Content Card */}
        <div  key={pathname} className="animate-tab bg-white/85 backdrop-blur-md rounded-2xl border border-[#d4af37]/40 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#801818] text-[#F6E299] flex items-center justify-center">
                <Icon size={20} />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  {currentPolicy.title}
                </h2>
                <p className="text-[11px] text-gray-500">
                  Last Updated: {currentPolicy.updated}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {currentPolicy.sections.map((sec) => (
              <div key={sec.heading} className="space-y-1.5">
                <h3 className="font-serif text-lg font-bold text-[#801818]">
                  {sec.heading}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
