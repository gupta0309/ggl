
import { useNavigate } from "react-router-dom";
import { AiOutlineHome } from "react-icons/ai";
import { BiDollarCircle } from "react-icons/bi";
import { PiFlaskBold } from "react-icons/pi";

import { useEffect, useState } from "react";
import { getReadymadeProperties } from "../Data/readymadeProperties";
import { getTokenizedProperties } from "../Data/tokenizedProperties";
 import {getUnderConstructionProperties} from "../Data/UnderConstructionProperties"
 
/* ================= TABS ================= */

const TABS = [
  { key: "readymade", label: "Readymade Project", des: "Fixed rental income", icon: <AiOutlineHome /> },
  // { key: "tokenized", label: "Tokenized Project", des: "Blockchain ownership", icon: <BiDollarCircle /> },
  { key: "tokenized", label: "OneTimeBuy Project", des: "Blockchain ownership", icon: <BiDollarCircle /> },
  { key: "construction", label: "Under Construction", des: "Secured income during build", icon: <PiFlaskBold /> },
];

/* ================= STATS ================= */

const STATS_BY_TAB = {
  readymade: [
    {
      label: "Total Properties",
      value: "248",
      sub: "Available for investment",
      bg: "bg-gradient-to-br from-[#2B7FFF] to-[#155DFC]",
    },
    {
      label: "Avg. APR",
      value: "11.2%",
      sub: "Annual return rate",
      bg: "bg-gradient-to-br from-[#00C950] to-[#00A63E]",
    },
    {
      label: "Total Invested",
      value: "$24.5M",
      sub: "Platform wide",
      bg: "bg-gradient-to-br from-[#AD46FF] to-[#9810FA]",
    },
    {
      label: "Active Investors",
      value: "1,842",
      sub: "Verified users",
      bg: "bg-gradient-to-br from-[#FF6900] to-[#F54900]",
    },
  ],

  tokenized: [
    {
      label: "Total Properties",
      value: "3",
      sub: "Tokenized on blockchain",
      bg: "bg-gradient-to-br from-[#AD46FF] to-[#9810FA]",
    },
    {
      label: "Market Cap",
      value: "$14.3M",
      sub: "Total value locked",
      bg: "bg-gradient-to-br from-[#2B7FFF] to-[#155DFC]",
    },
    {
      label: "Avg. Appreciation",
      value: "$18.5M",
      sub: "Token price growth",
      bg: "bg-gradient-to-br from-[#00C950] to-[#00A63E]",
    },
    {
      label: "24h Volume",
      value: "$365K",
      sub: "Trading activity",
      bg: "bg-gradient-to-br from-[#FF6900] to-[#F54900]",
    },
  ],

  construction: [
    {
      label: "Total Properties",
      value: "248",
      sub: "Available for investment",
      bg: "bg-gradient-to-br from-[#2B7FFF] to-[#155DFC]",
    },
    {
      label: "Avg. APR",
      value: "11.2%",
      sub: "Annual return rate",
      bg: "bg-gradient-to-br from-[#00C950] to-[#00A63E]",
    },
    {
      label: "Total Invested",
      value: "$24.5M",
      sub: "Platform wide",
      bg: "bg-gradient-to-br from-[#AD46FF] to-[#9810FA]",
    },
    {
      label: "Active Investors",
      value: "1842",
      sub: "Verified users",
      bg: "bg-gradient-to-br from-[#FF6900] to-[#F54900]",
    },
  ],
};



import { FiArrowUpRight } from "react-icons/fi";
import { IoTrendingUpOutline } from "react-icons/io5";
import { LuLock } from "react-icons/lu";
import { IoLocationOutline } from "react-icons/io5";
import { AiTwotoneCheckCircle } from "react-icons/ai";
import { IoAnalyticsOutline } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { FaRegClock } from "react-icons/fa";
import { FaRegCircleCheck } from "react-icons/fa6";


export default function Investments() {

  const [activeTab, setActiveTab] = useState("tokenized");


  

  const activeStats = STATS_BY_TAB[activeTab] || [];

  const [tokenized, setTokenized] = useState([]);
  const [readymade, setReadymade] = useState([]);
  const [construction, setConstruction] = useState([]);



  const [loading, setLoading] = useState({
    readymade: true,
    tokenized: true,
    construction: true,
  });




useEffect(() => {
  const loadReadymade = async () => {
    try {
      const data = await getReadymadeProperties();
      setReadymade(data || []);
    } catch (e) {
      setReadymade([]);
    } finally {
      setLoading(prev => ({ ...prev, readymade: false }));
    }
  };
  loadReadymade();
}, []);


useEffect(() => {
  const loadTokenized = async () => {
    try {
      const data = await getTokenizedProperties();
      setTokenized(data || []);
    } catch (e) {
      setTokenized([]);
    } finally {
      setLoading(prev => ({ ...prev, tokenized: false }));
    }
  };
  loadTokenized();
}, []);

useEffect(() => {
  const loadConstruction = async () => {
    try {
      const data = await getUnderConstructionProperties();
      setConstruction(data || []);
    } catch (e) {
      setConstruction([]);
    } finally {
      setLoading(prev => ({ ...prev, construction: false }));
    }
  };
  loadConstruction();
}, []);



    const filtered =
  activeTab === "readymade"
    ? readymade
    : activeTab === "tokenized"
    ? tokenized
    : activeTab === "construction"
    ? construction
    : [];




    const navigate = useNavigate();
    const isLoading = loading[activeTab];


  return (
    <div className="space-y-8 dmfont">
      {/* ================= HEADER ================= */}
      <div>
        <h2 className="text-3xl dmfont font-Medium text-[#101828] pb-2">Property Investment</h2>
        <p className="text-[16px] font-Regular dmfont text-[#4A5565]">
          Explore investment opportunities in real estate
        </p>
      </div>

      {/* ================= TABS ================= */}
      <div className="flex gap-4 flex-wrap">
        {TABS.map((tab) => (
         <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-4 px-5 py-4  text-left transition-all duration-300
              ${
                activeTab === tab.key
                  ? " text-[#155DFC] border-b-[1.54px] border-b-[#155DFC] "
                  : " text-gray-600  hover:border-b-[1.54px] hover:border-b-[#155DFC]"
              }`}
          >
            {/* LEFT ICON */}
            <div
              className={`text-xl p-3 rounded-2xl flex-shrink-0 border-[0.5px] border-[#CECECE]
                ${
                  activeTab === tab.key
                    ? "text-[#FFFFFF] bg-gradient-to-r from-[#2460F5] to-[#3B1DDA]"
                    : "text-[#898989] bg-[#FFFFFF] hover:text-[#FFFFFF] hover:bg-gradient-to-r hover:from-[#2460F5] hover:to-[#3B1DDA]"
                }
              `}
            >
              {tab.icon}
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex flex-col">
              <span className="font-semibold text-lg leading-tight">
                {tab.label}
              </span>
              <p className="text-sm text-[#6A7282]">
                {tab.des}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        {activeStats.map((stat, i) => (
          <div
            key={i}
            className={`${stat.bg} text-white rounded-xl p-6`}
          >
            <p className="text-sm font-Regular pb-2">{stat.label}</p>
            <h3 className="text-3xl font-SemiBold pb-2">{stat.value}</h3>
            <p className="text-sm font-Regular">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* ================= PROPERTY GRID ================= */}

      {/* {loading ? (
        <div className="text-center py-20">
          <p className="text-lg text-[#4A5565]">Loading investment opportunities...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg text-[#4A5565]">No tokenized properties available at the moment</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((p) => { */}

      {/* ================= PROPERTY GRID ================= */}

{isLoading ? (
  <div className="text-center py-20">
    <p className="text-lg text-[#4A5565]">
      Loading investment opportunities...
    </p>
  </div>
) : filtered.length === 0 ? (
  <div className="text-center py-20">
    <p className="text-lg text-[#4A5565]">
      No {activeTab} properties available at the moment
    </p>
  </div>
) : (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
    {filtered.map((p) => {
      /* ====== EXISTING CARD LOGIC AS-IS ====== */

          /* ================= READYMAD ================= */
          if (activeTab === "readymade") {
            const filledPercent =
             ((p.totalSlots - p.availableTokens) / p.totalSlots) * 100;



  
            return (
              <div
                key={p.id}
                className="bg-white rounded-2xl shadow border border-[#E5E7EB] overflow-hidden"
              >
             
                <div className="relative">
                {/* <img
                  src={p.image || p.gallery?.[0]}
                  alt={p.title}
                  className="h-[224px] w-full object-cover"
                /> */}
                 <img
                  src={p.images?.[0] || p.image}
                  alt={p.title}
                  className="h-[256px] w-full object-cover"
                />

                  {/* <img
                    src={p.gallery[0]}
                    alt={p.title}
                    className="h-[224px] w-full object-cover"
                  /> */}
                  <div className="absolute top-3 left-3 flex gap-2">
                   
                    <span className="bg-[#FFFFFFF2] text-[#101828] text-xs px-3 py-1 rounded-full">
                      {p.risk}
                    </span>

                   
                    <span className="bg-gradient-to-r from-[#FF6900] to-[#FB2C36] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                      {p.deal}
                    </span>

                  </div>

                 
                  <span className="absolute top-3 right-3 bg-[#00C950E5] text-white text-xs px-3 py-1 rounded-full">
                    {p.rate}
                  </span>

               
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                    <h3 className="text-white font-semibold text-xl leading-tight">
                      {p.title}
                    </h3>
                    <p className="text-white/90 text-sm">{p.location}</p>
                  </div>
                </div>

              
                <div className="p-2 space-y-5">
                 
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs text-[#6A7282] mb-1">Total Value</p>
                      <p className="text-lg font-semibold text-[#101828]">
                        ${p.propertyValue}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6A7282] mb-1">
                        Current Property Price
                      </p>
                      <p className="text-lg font-semibold text-[#101828]">
                        ${p.tokenPrice}
                      </p>
                    </div>
                  </div>

              
                  <div className="bg-gradient-to-br from-[#EFF6FF] to-[#FAF5FF] border border-[#DBEAFE] rounded-2xl p-4 space-y-3">
                    <div className="flex justify-between items-center ">
                      <div className="flex  gap-4 justify-between items-center">
                        <div className="rounded-lg  p-2 bg-gradient-to-br from-[#2B7FFF] to-[#9810FA] text-white text-md"><FiUsers /></div>
                        <div className="">
                          <p className="text-sm font-SemiBold text-[#101828]">
                            Investment Slots
                          </p>
                          <p className="text-xs text-[#4A5565]">
                            ${p.pricePerSlot} 
                          </p>
                        </div>
                      </div>
                      <div className="gap-2">
                        <p className="text-blue-600 text-right font-semibold text-sm">
                          {p.availableTokens}
                        </p>
                        <p className="text-[#4A5565] text-xs">
                          available
                        </p>
                      </div>
                    </div>

                 
                    <div>
                      <div className="flex justify-between text-xs text-[#4A5565] mb-1">
                        <span>Slots Filled</span>
                        <span>{filledPercent.toFixed(1)}%</span>
                      </div>

                      <div className="h-2 bg-[#E5E7EB] rounded-full">
                        <div
  className="h-2 bg-gradient-to-r from-[#2B7FFF] to-[#9810FA] rounded-full transition-all duration-500"
  style={{ width: `${Math.min(filledPercent, 100)}%` }}
/>


                      </div>

                      <div className="flex justify-between text-xs text-[#6A7282] mt-1">
                        <span>{p.progress}</span>
                        <span>{p.tokensPerSlot} tokens/slot</span>
                        {/* <span>{p.tokenperslot} tokens/slot</span> */}
                      </div>
                    </div>



                  </div>

                
                  <div className="grid grid-cols-3 text-center">
                    <div>
                      <p className="text-xs text-[#6A7282]">Bedrooms</p>
                      <p className="font-semibold text-sm text-[#101828]">
                        {p.stats?.beds}
                      {/* {p.stats.beds} */}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6A7282]">Bathrooms</p>
                      <p className="font-semibold text-sm text-[#101828]">
                      {/* {p.stats.baths} */}
                      {p.stats?.baths}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6A7282]">Area</p>
                      <p className="font-semibold text-sm text-[#101828]">
                      {/* {p.stats.area} */}
                      {p.stats?.area}
                      </p>
                    </div>
                  </div>

                 
                  <div className="flex gap-4 justify-between">
                    <div className="bg-[#F0FDF4] rounded-xl p-3 flex items-center gap-3 w-1/2">                      
                     
                      <div className="text-green-600 text-xl">
                        <IoTrendingUpOutline />
                      </div>
                  
                      <div className="flex flex-col">
                        <div className="bg-green-50 text-[#4A5565] text-sm py-1 rounded-lg flex items-left w-fit">
                          Exp. Growth
                        </div>
                        <p className="font-semibold text-sm  text-[#008236]">{p.growth}%</p>
                      </div>
                    </div>

                    <div className="bg-[#EFF6FF] rounded-xl p-3 flex items-center gap-3 w-1/2">
                      <div className="text-[#155DFC] text-xl"><LuLock /></div>
                      <div className="flex flex-col">
                        <div className=" bg-green-50 text-[#4A5565] text-sm py-1 rounded-lg flex items-left w-fit">
                          Transferable 
                        </div>
                        <p className="font-semibold text-sm text-[#1447E6]">{p.transferable}</p>
                      </div> 
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/user/property-investments/readymade/${p.id}`)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2460F5] to-[#3B1DDA] text-white"
                  >
                    View Details & Invest Now 
                  </button>
                </div>
              </div>

             
            );
          }

          /* ================= TOKENIZED ================= */
          if (activeTab === "tokenized") {
            return (
             <div
              key={p.id}
              className="bg-white rounded-3xl shadow-lg border border-[#F3F4F6] overflow-hidden"
            >
              {/* IMAGE */}
              <div className="relative">
                <img
                  src={p.images?.[0] || p.image}
                  alt={p.title}
                  className="h-[256px] w-full object-cover"
                />

                {/* <img
                  src={p.images[1]}
                  alt={p.title}
                  className="h-[256px] w-full object-cover"
                /> */}

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1 bg-gradient-to-r from-[#00C950] to-[#00A63E] text-white text-xs px-3 py-1 rounded-full font-medium">
                    <IoTrendingUpOutline className="text-sm" />
                    <span>{p.growth}%</span>
                  </span>

                  <span className="inline-flex items-center bg-gradient-to-r from-[#2460F5] to-[#3B1DDA] text-white text-xs px-3 py-1 rounded-full font-medium">
                    {p.chain}
                  </span>
                </div>


                {/* Wishlist */}
                <button className="absolute top-3 right-3 bg-white rounded-full p-1 shadow">
                  🤍
                </button>

                {/* Location */}
                <div className="absolute bottom-3 left-3 text-white text-sm flex items-center gap-1">
                  <IoLocationOutline /> {p.location}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-5 space-y-4">
                <h3 className="text-lg font-semibold text-[#101828]">
                  {p.title}
                </h3>

                {/* Total Value (NO FORMAT CHANGE) */}
                <div className="border-b border-[#F3F4F6]
">
                  <p className="text-2xl font-bold text-[#101828]">
                ${p.propertyValue}
                  </p>
                  <p className="text-sm text-[#6A7282]  pb-4">
                    Total property value
                  </p>
                </div>

                {/* Token price & appreciation */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gradient-to-br from-[#F5F8FF] to-[#E8F1FF] rounded-xl p-3">
                    <p className="flex items-center gap-1 font-medium  mb-1">
                      <AiTwotoneCheckCircle className="text-lg text-[#2460F5]" />
                      <span className="text-[#4A5565] text-xs">TOKEN PRICE</span>
                    </p>
                    <p className="text-2xl font-semibold text-[#2460F5]">
                      ${p.tokenPrice}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-[#F5F8FF] to-[#E8F1FF] rounded-xl p-3">
                    <p className="flex items-center gap-1  mb-1">
                      <IoTrendingUpOutline className="text-lg font-medium  text-[#00A63E]" />
                      <span className="text-[#4A5565] font-medium  text-xs">APPRECIATION</span>
                    </p>
                    <p className="text-2xl font-semibold text-[#00A63E]">
                      {p.growth}
                    </p>
                  </div>
                </div>

                {/* STATS (sirf available data) */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#4A5565] text-sm font-medium">Min. Investment</span>
                    <span className="font-medium text-sm text-[#101828]">
                      ${p.mininvest}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#4A5565] text-sm font-medium">Available Tokens</span>
                    <span className="font-medium text-sm text-[#155DFC]">
                      {p.avaitoken}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#4A5565] text-sm font-medium">Token Holders</span>
                    <span className="inline-flex items-center gap-1 ">
                      <FiUsers className="text-base font-SemiBold text-[#6A7282]" />
                      <span className="font-medium text-sm text-[#101828]">{p.tokenHolders}</span>
                    </span>
                  </div>

                  <div className="flex text-[#4A5565] justify-between text-sm font-medium">
                    <span className="text-[#6A7282]">24h Volume</span>
                    <span className="inline-flex items-center gap-1 ">
                      <IoAnalyticsOutline className="text-base font-SemiBold text-[#6A7282]" />
                      <span className="font-medium text-sm  text-[#101828]">${p.volume}</span>
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => navigate(`/user/property-investments/tokenized/${p.id}`)}
                    className="flex-1 border border-[#101828] text-[#101828] text-md rounded-full py-2 font-medium"
                  >
                    View Properties
                  </button>
                  {/* <button className="flex-1 border border-[#101828] text-[#101828] text-md rounded-full py-2 font-medium">
                    View Details
                  </button> */}
                  <button
                    onClick={() => navigate(`/user/property-investments/tokenized/${p.id}`)}
                    className="flex-1 bg-gradient-to-r from-[#2460F5] to-[#3B1DDA] shadow-[0px_4px_6px_-4px_#1B10FA4D,0px_10px_15px_-3px_#2310FA4D] text-white px-6 rounded-full py-2 font-medium "
                  >
                    Buy Properties
                  </button>

                  {/* <button className="flex-1 bg-gradient-to-r from-[#2460F5] to-[#3B1DDA] shadow-[0px_4px_6px_-4px_#1B10FA4D,0px_10px_15px_-3px_#2310FA4D] text-white px-6 rounded-full py-2 font-medium ">
                    Buy Tokens
                  </button> */}
                </div>
              </div>
            </div>

            );
          }

          /* ================= CONSTRUCTION ================= */
          return (
            <div
              key={p.id}
              className="bg-[#FFFFFF] rounded-2xl shadow border border-[#E5E7EB] overflow-hidden"
            >
        
              <div className="relative">
              {/* <img
                src={p.images?.[0]}
                alt={p.title}
                className="h-[224px] w-full object-cover"
              /> */}
               <img
                  src={p.images?.[0] || p.image}
                  alt={p.title}
                  className="h-[256px] w-full object-cover"
                />

                {/* <img
                  src={p.images[0]}
                  alt={p.title}
                  className="h-[224px] w-full object-cover"
                /> */}

               
                <span className="absolute top-3 left-3 flex items-center gap-1 bg-[#FF6900] text-white text-xs px-3 py-1 rounded-full">
                  <FaRegClock />
                  <span>{p.projectCompletion}</span>
                </span>


                <span className="absolute top-3 right-3 bg-[#FFFFFFF2] text-[#101828] text-xs font-Medium px-3 py-1 rounded-full">
                  {p.risklevel}
                </span>

             
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                  <h3 className="text-white font-semibold text-xl">
                    {p.title}
                  </h3>
                  <p className="text-white font-medium text-xs">{p.location}</p>
                </div>
              </div>

              
              <div className="p-5 space-y-5">

               
                <div className="bg-gradient-to-br from-[#FFF7ED] to-[#FFFBEB] border border-[#FFEDD4] rounded-xl p-4">
                  <div className="flex justify-between items-center mb-1">
                    <div>
                      <p className="text-sm font-medium text-[#101828]">
                        Construction Progress
                      </p>

                      <p className="text-xs text-[#4A5565]">
                        {p.constructionprogress}
                      </p>


                    </div>
                    <p className="text-[#F54900] font-bold text-2xl">
                      {p.overallprogress}%
                    </p>

                    
                  </div>

                  <div className="h-2.5 bg-[#FFFFFF] border border-[#FFEDD4] rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-2.5 bg-gradient-to-r from-[#FF6900] to-[#FE9A00] rounded-full transition-all duration-500"
                    style={{ width: `${p.overallprogress}%` }}
                  />
                </div>


                  <div className="flex justify-between font-normal text-xs text-[#4A5565] mt-2">
                    <span>Started: {p.Started}</span>
                    <span>Expected: {p.sidebar.completion}</span>
                  </div>
                </div>

               
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-[#6A7282]">Monthly Income</p>
                    <p className="text-[#00A63E] font-semibold text-lg">
                      {p.sidebar.expectedROI}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6A7282]">Min. Investment</p>
                    <p className="font-semibold text-lg text-[#101828]">
                      ${p.sidebar.minInv}
                    </p>
                  </div>
                </div>

           
                <div>
                  <div className="flex justify-between text-sm font-normal text-[#4A5565] mb-1">
                    <span>Funding Progress</span>
                    <span>{p.sidebar.funprogress}%</span>
                  </div>

                <div className="h-2 bg-[#E5E7EB] rounded-full">
                  <div
                    className="h-2 bg-gradient-to-r from-[#2B7FFF] to-[#9810FA] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(p.sidebar.funprogress, 100)}%` }}
                  />
                </div>
                  <div className="flex justify-between text-xs text-[#6A7282] mt-1">
                    <span>${p.sidebar.raised} raised</span>
                    <span>{p.sidebar.investors} investors</span>
                  </div>
                </div>

               
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-[#F9FAFB] rounded-xl py-3">
                    <p className="text-xs text-[#6A7282]">Bedrooms</p>
                    <p className="font-semibold text-sm text-[#101828]">
                      {p.tabs?.overview?.details?.beds}
                    {/* {p.tabs.overview.details.beds} */}
                    </p>
                  </div>
                  <div className="bg-[#F9FAFB] rounded-xl py-3">
                    <p className="text-xs text-[#6A7282]">Bathrooms</p>
                    <p className="font-semibold text-sm text-[#101828]">
                      {p.tabs?.overview?.details?.baths}
                    {/* {p.tabs.overview.details.baths} */}
                    </p>
                  </div>
                  <div className="bg-[#F9FAFB] rounded-xl py-3">
                    <p className="text-xs text-[#6A7282]">Area</p>
                    <p className="font-semibold text-sm text-[#101828]">
                      {p.tabs?.overview?.details?.area}
                    {/* {p.tabs.overview.details.area} */}
                    </p>
                  </div>
                </div>

               
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#F0FDF4] rounded-xl p-3 flex items-center gap-3">
                    <div className="text-green-600 text-xl">
                      <IoTrendingUpOutline />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-xs font-medium font- text-[#4A5565]">Duration</p>
                      <p className="font-semibold text-[#008236] text-sm">
                        {p.sidebar.duration}
                      </p>
                    </div>
                  </div>
                  <div className="bg-[#F0FDF4] rounded-xl p-3 flex items-center gap-3">
                   <div className="text-[#155DFC] text-xl">
                      <FaRegCircleCheck />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-xs font-medium text-[#4A5565]">Exit Option</p>
                      <p className="font-semibold text-sm text-[#1447E6]">
                        {p.exit}
                      </p>
                    </div>
                  </div>
                </div>

               
                <button onClick={() => navigate(`/user/property-investments/construction/${p.id}`)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF6900] to-[#E17100] hover:from-[#E17100] hover:to-[#C95F00] transition-all duration-300 text-white text-md font-Medium flex items-center justify-center gap-2">
                  View Progress & Invest Now
                  <FiArrowUpRight className="text-lg" />
                </button>
              </div>
            </div>
          );


        })}
        </div>
      )}
    </div>
  );
}
