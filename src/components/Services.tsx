import AccountBalanceWallet from "@mui/icons-material/AccountBalanceWallet";
import Api from "@mui/icons-material/Api";
import Apps from "@mui/icons-material/Apps";
import Article from "@mui/icons-material/Article";
import Assessment from "@mui/icons-material/Assessment";
import AutoAwesome from "@mui/icons-material/AutoAwesome";
import Calculate from "@mui/icons-material/Calculate";
import Dashboard from "@mui/icons-material/Dashboard";
import Description from "@mui/icons-material/Description";
import Extension from "@mui/icons-material/Extension";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Gavel from "@mui/icons-material/Gavel";
import GroupAdd from "@mui/icons-material/GroupAdd";
import HowToReg from "@mui/icons-material/HowToReg";
import Language from "@mui/icons-material/Language";
import PersonAddAlt1 from "@mui/icons-material/PersonAddAlt1";
import Search from "@mui/icons-material/Search";
import Settings from "@mui/icons-material/Settings";
import SwapHoriz from "@mui/icons-material/SwapHoriz";
import TrackChanges from "@mui/icons-material/TrackChanges";
import TrendingUp from "@mui/icons-material/TrendingUp";
import VerifiedUser from "@mui/icons-material/VerifiedUser";
import Web from "@mui/icons-material/Web";
import WorkOutlined from "@mui/icons-material/WorkOutlined";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import type { ComponentType } from "react";
import { services } from "../components/Content";

const topicIcons: Record<string, ComponentType<SvgIconProps>> = {
  Positioning: TrackChanges,
  "Website presence": Language,
  SEO: Search,
  LinkedIn: GroupAdd,
  Content: Article,
  "Lead generation": PersonAddAlt1,
  "AI adoption": AutoAwesome,
  "Bookkeeping and accounting services (where qualified)": Calculate,
  Reporting: Assessment,
  Budgets: AccountBalanceWallet,
  "Cash flow": SwapHoriz,
  Profitability: TrendingUp,
  "Custom websites": Web,
  "Web applications": Apps,
  APIs: Api,
  Integrations: Extension,
  Dashboards: Dashboard,
  Automation: Settings,
  "Recruitment support": GroupAdd,
  Onboarding: HowToReg,
  "HR processes": Settings,
  Policies: Description,
  "Employee experience": FavoriteBorder,
  "Contract administration": Article,
  "Employment processes": WorkOutlined,
  "GDPR coordination": VerifiedUser,
  "Governance support": Gavel,
};

export default function Services() {
  return (
    <Box component="section" id={services.id} className="bg-fjord py-20 text-birch">
      <Box className="mx-auto max-w-6xl px-6">
        <Box component="h2" className="mb-3 max-w-2xl font-display text-4xl leading-tight font-bold tracking-tight">
          {services.title}
        </Box>
        <Box component="p" className="mb-12 max-w-xl text-lg text-birch/80">
          {services.intro}
        </Box>

        <Box className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-6">
          {services.items.map((item, index) => (
            <Card
              component="article"
              variant="outlined"
              elevation={0}
              key={item.name}
              className={[
                "group flex h-full min-h-72 min-w-0 flex-col items-center justify-center rounded-md border border-fjord/70 bg-birch text-center text-fjord transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-out md:hover:-translate-y-1 md:hover:scale-[1.025] hover:border-birch/40 hover:bg-fjord hover:text-birch hover:shadow-[0_18px_35px_rgba(20,48,74,0.16)] md:min-h-80 lg:min-h-96",
                "sm:col-span-1",
                "md:col-span-2",
                index === 3 ? "md:col-start-2" : "",
              ].join(" ")}
              sx={{
                display: "flex",
                padding: 2.5,
                backgroundColor: "#eef1ec",
                borderColor: "rgba(20, 48, 74, 0.7)",
                color: "#14304a",
                transition: "transform 300ms ease-out, background-color 300ms ease-out, border-color 300ms ease-out, color 300ms ease-out, box-shadow 300ms ease-out",
                "@media (hover: hover) and (pointer: fine)": {
                  "&:hover": {
                    transform: "translateY(-4px) scale(1.025)",
                    backgroundColor: "#14304a",
                    borderColor: "rgba(238, 241, 236, 0.4)",
                    color: "#eef1ec",
                    boxShadow: "0 18px 35px rgba(20, 48, 74, 0.16)",
                  },
                },
              }}
            >
              <Box className="flex h-full w-full flex-col items-center justify-center">
                <Box
                  component="p"
                  className="mb-4 font-[cursive] text-3xl font-black tracking-normal text-lingon group-hover:text-birch"
                  aria-hidden="true"
                >
                  0{index + 1}
                </Box>
                <Box component="h3" className="mb-4 font-display text-lg leading-tight font-bold xl:text-xl">
                  {item.name}
                </Box>
                <Box component="ul" className="m-0 w-full max-w-56 list-none space-y-2 p-0 text-base leading-relaxed text-fjord/75 group-hover:text-birch/80">
                  {item.topics.map((topic) => {
                    const Icon = topicIcons[topic];
                    return (
                      <Box component="li" key={topic} className="flex items-start gap-2 text-left">
                        <Icon
                          className="mt-0.5 size-4 shrink-0"
                          aria-hidden="true"
                          sx={{
                            color: "#14304a",
                            "@media (hover: hover) and (pointer: fine)": {
                              "article:hover &": { color: "#eef1ec" },
                            },
                          }}
                        />
                        <Box component="span">{topic}</Box>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
