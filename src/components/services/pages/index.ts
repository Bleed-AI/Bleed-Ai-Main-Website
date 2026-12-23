import type { ComponentType } from "react";
import AiSearch from "./ai-search";
import Articles from "./articles";
import BuyerList from "./buyer-list";
import Citations from "./citations";
import CompetitorEngagers from "./competitor-engagers";
import DirectMail from "./direct-mail";
import EmailCampaign from "./email-campaign";
import JobSignals from "./job-signals";
import LeadMagnetApp from "./lead-magnet-app";
import LeadMagnetPosts from "./lead-magnet-posts";
import LinkedinOutreach from "./linkedin-outreach";
import LinkedinPosts from "./linkedin-posts";
import NetworkGrowth from "./network-growth";
import PageRevamp from "./page-revamp";
import PostEngagers from "./post-engagers";
import Reactivation from "./reactivation";
import SmartEngagement from "./smart-engagement";
import Video from "./video";
import VideoRepurpose from "./video-repurpose";
import WebsiteVisitors from "./website-visitors";

/** One file per service, keyed by its id in lib/slots.ts. */
export const SERVICE_PAGES: Record<string, ComponentType> = {
  "ai-search": AiSearch,
  "articles": Articles,
  "buyer-list": BuyerList,
  "citations": Citations,
  "competitor-engagers": CompetitorEngagers,
  "direct-mail": DirectMail,
  "email-campaign": EmailCampaign,
  "job-signals": JobSignals,
  "lead-magnet-app": LeadMagnetApp,
  "lead-magnet-posts": LeadMagnetPosts,
  "linkedin-outreach": LinkedinOutreach,
  "linkedin-posts": LinkedinPosts,
  "network-growth": NetworkGrowth,
  "page-revamp": PageRevamp,
  "post-engagers": PostEngagers,
  "reactivation": Reactivation,
  "smart-engagement": SmartEngagement,
  "video": Video,
  "video-repurpose": VideoRepurpose,
  "website-visitors": WebsiteVisitors,
};
