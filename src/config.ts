import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Mylong",
	subtitle: "思考与实验笔记",
	description: "从认知方法到智能体协作，记录每一次判断与验证。",
	lang: "zh_CN",
	themeColor: { hue: 221, fixed: false },
	banner: {
		enable: true,
		src: "/art/ridge.svg",
		position: "center",
		credit: { enable: false, text: "" },
	},
	toc: { enable: true, depth: 2 },
	favicon: [{ src: "/avatar.svg", sizes: "any" }],
};

export const navBarConfig: NavBarConfig = {
	links: [LinkPreset.Home, LinkPreset.Archive, LinkPreset.About],
};

export const profileConfig: ProfileConfig = {
	avatar: "/avatar.svg",
	name: "Mylong",
	bio: "关注多智能体、实验设计与认知方法。",
	links: [],
};

export const licenseConfig: LicenseConfig = {
	enable: false,
	name: "",
	url: "",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};
