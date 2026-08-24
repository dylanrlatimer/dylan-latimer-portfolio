import type { ComponentType } from 'react';
import type { Card3DProps, CardKitCardKind, CardMiniProps, CardKitThemeId } from './core/contract';
import KitDemoCard3D from './cards/demo/KitDemo/KitDemoCard3D';
import HoldingsPlaidCard3D from './cards/equivox/HoldingsPlaid/HoldingsPlaidCard3D';
import HoldingsProofOfOwnershipCard3D from './cards/equivox/HoldingsProofOfOwnership/HoldingsProofOfOwnershipCard3D';
import TimelinePostsCard3D from './cards/equivox/TimelinePosts/TimelinePostsCard3D';
import CompanyRealtime3DCard from './cards/equivox/CompanyRealtime/CompanyRealtime3DCard';
import CompanyPageCard3D from './cards/equivox/CompanyPage/CompanyPageCard3D';
import CompanyStockPanel3DCard from './cards/equivox/CompanyStockPanel/CompanyStockPanel3DCard';
import ProposalSupportCard3D from './cards/equivox/ProposalSupport/ProposalSupportCard3D';
import ProposalDraftingCard3D from './cards/equivox/ProposalDrafting/ProposalDraftingCard3D';
import ProposalSignaturesSubmissionCard3D from './cards/equivox/ProposalSignaturesSubmission/ProposalSignaturesSubmissionCard3D';
import DiscussionPageCard3D from './cards/equivox/DiscussionPage/DiscussionPageCard3D';
import DiscussionThreadsCard3D from './cards/equivox/DiscussionThreads/DiscussionThreadsCard3D';
import DiscussionMediaCard3D from './cards/equivox/DiscussionMedia/DiscussionMediaCard3D';
import DiscussionPollingCard3D from './cards/equivox/DiscussionPolling/DiscussionPollingCard3D';
import TimelineComposerCard3D from './cards/equivox/TimelineComposer/TimelineComposerCard3D';
import AuthSignUpCard3D from './cards/equivox/AuthSignUp/AuthSignUpCard3D';
import AuthSettingsCard3D from './cards/equivox/AuthSettings/AuthSettingsCard3D';
import AuthProfileCard3D from './cards/equivox/AuthProfile/AuthProfileCard3D';
import AuthAdminCard3D from './cards/equivox/AuthAdmin/AuthAdminCard3D';
import ProposalsTeaserCardMini from './cards/equivox/ProposalsTeaser/ProposalsTeaserCardMini';
import DiscussionsTeaserCardMini from './cards/equivox/DiscussionsTeaser/DiscussionsTeaserCardMini';
import MarketDataTeaserCardMini from './cards/equivox/MarketDataTeaser/MarketDataTeaserCardMini';
import HoldingsTeaserCardMini from './cards/equivox/HoldingsTeaser/HoldingsTeaserCardMini';
import HomepageFeaturedCard3D from './cards/akuba/HomepageFeatured/HomepageFeaturedCard3D';
import HomepageCategoriesCard3D from './cards/akuba/HomepageCategories/HomepageCategoriesCard3D';
import SearchProductsCard3D from './cards/akuba/SearchProducts/SearchProductsCard3D';
import SearchSellersCard3D from './cards/akuba/SearchSellers/SearchSellersCard3D';
import SearchFiltersCard3D from './cards/akuba/SearchFilters/SearchFiltersCard3D';
import ListingsProductPageCard3D from './cards/akuba/ListingsProductPage/ListingsProductPageCard3D';
import ListingsSellerPageCard3D from './cards/akuba/ListingsSellerPage/ListingsSellerPageCard3D';
import ListingsFavoritesPageCard3D from './cards/akuba/ListingsFavoritesPage/ListingsFavoritesPageCard3D';
import SellerApplicationFormCard3D from './cards/akuba/SellerApplicationForm/SellerApplicationFormCard3D';
import SellerApplicationReviewCard3D from './cards/akuba/SellerApplicationReview/SellerApplicationReviewCard3D';
import SellerApplicationStatusCard3D from './cards/akuba/SellerApplicationStatus/SellerApplicationStatusCard3D';
import SellerDashboardProfileCard3D from './cards/akuba/SellerDashboardProfile/SellerDashboardProfileCard3D';
import SellerDashboardProductsCard3D from './cards/akuba/SellerDashboardProducts/SellerDashboardProductsCard3D';
import SellerDashboardImagesCard3D from './cards/akuba/SellerDashboardImages/SellerDashboardImagesCard3D';
import AdminDashboardStorefrontCard3D from './cards/akuba/AdminDashboardStorefront/AdminDashboardStorefrontCard3D';
import AdminDashboardCategoriesCard3D from './cards/akuba/AdminDashboardCategories/AdminDashboardCategoriesCard3D';
import AdminDashboardMarketsCard3D from './cards/akuba/AdminDashboardMarkets/AdminDashboardMarketsCard3D';
import ModerationReportCard3D from './cards/akuba/ModerationReport/ModerationReportCard3D';
import ModerationInboxCard3D from './cards/akuba/ModerationInbox/ModerationInboxCard3D';
import AuthenticationFlowCard3D from './cards/akuba/AuthenticationFlow/AuthenticationFlowCard3D';
import AuthenticationSettingsCard3D from './cards/akuba/AuthenticationSettings/AuthenticationSettingsCard3D';

export type CardKitCardEntry = {
  id: string;
  label: string;
  kind: CardKitCardKind;
  featureSlug?: string;
  component: ComponentType<Card3DProps> | ComponentType<CardMiniProps>;
};

export type CardKitProjectEntry = {
  id: string;
  label: string;
  theme: CardKitThemeId;
  cards: CardKitCardEntry[];
};

export const cardKitProjects: CardKitProjectEntry[] = [
  {
    id: 'demo',
    label: 'Kit Demo',
    theme: 'demo',
    cards: [{ id: 'kit-demo', kind: '3d', label: 'Kit Demo', component: KitDemoCard3D }],
  },
  {
    id: 'equivox',
    label: 'Equivox',
    theme: 'equivox',
    cards: [
      { id: 'holdings-plaid', kind: '3d', label: 'Holdings — Plaid', component: HoldingsPlaidCard3D },
      { id: 'holdings-proof', kind: '3d', label: 'Holdings — Proof of Ownership', component: HoldingsProofOfOwnershipCard3D },
      { id: 'timeline-posts', kind: '3d', label: 'Timeline — Feed', component: TimelinePostsCard3D },
      { id: 'company-realtime', kind: '3d', label: 'Market Data — Realtime', component: CompanyRealtime3DCard },
      { id: 'company-page', kind: '3d', label: 'Market Data — Stock Page', component: CompanyPageCard3D },
      { id: 'company-stock-panel', kind: '3d', label: 'Market Data — Stock Panel', component: CompanyStockPanel3DCard },
      { id: 'proposal-support', kind: '3d', label: 'Proposals — Support', component: ProposalSupportCard3D },
      { id: 'proposal-drafting', kind: '3d', label: 'Proposals — Drafting', component: ProposalDraftingCard3D },
      { id: 'proposal-signatures', kind: '3d', label: 'Proposals — Signatures & Submission', component: ProposalSignaturesSubmissionCard3D },
      { id: 'discussion-page', kind: '3d', label: 'Discussions — Post Page', component: DiscussionPageCard3D },
      { id: 'discussion-threads', kind: '3d', label: 'Discussions — Threads', component: DiscussionThreadsCard3D },
      { id: 'discussion-media', kind: '3d', label: 'Discussions — Media', component: DiscussionMediaCard3D },
      { id: 'discussion-polling', kind: '3d', label: 'Discussions — Polling', component: DiscussionPollingCard3D },
      { id: 'timeline-composer', kind: '3d', label: 'Timeline — Composer', component: TimelineComposerCard3D },
      { id: 'auth-sign-up', kind: '3d', label: 'Auth — Sign Up', component: AuthSignUpCard3D },
      { id: 'auth-profile', kind: '3d', label: 'Auth — Profile', component: AuthProfileCard3D },
      { id: 'auth-admin', kind: '3d', label: 'Auth — Admin', component: AuthAdminCard3D },
      { id: 'auth-settings', kind: '3d', label: 'Auth — Settings', component: AuthSettingsCard3D },
      { id: 'proposals-teaser', kind: 'mini', label: 'Proposals Teaser', component: ProposalsTeaserCardMini },
      { id: 'discussions-teaser', kind: 'mini', label: 'Discussions Teaser', component: DiscussionsTeaserCardMini },
      { id: 'market-data-teaser', kind: 'mini', label: 'Market Data Teaser', component: MarketDataTeaserCardMini },
      { id: 'holdings-teaser', kind: 'mini', label: 'Holdings Teaser', component: HoldingsTeaserCardMini },
    ],
  },
  {
    id: 'akuba',
    label: 'Akuba',
    theme: 'akuba',
    cards: [
      { id: 'homepage-featured', kind: '3d', label: 'Homepage — Featured', component: HomepageFeaturedCard3D },
      { id: 'homepage-categories', kind: '3d', label: 'Homepage — Categories', component: HomepageCategoriesCard3D },
      { id: 'search-products', kind: '3d', label: 'Search — Products', component: SearchProductsCard3D },
      { id: 'search-sellers', kind: '3d', label: 'Search — Sellers', component: SearchSellersCard3D },
      { id: 'search-filters', kind: '3d', label: 'Search — Filters', component: SearchFiltersCard3D },
      { id: 'listings-product', kind: '3d', label: 'Listings — Product Page', component: ListingsProductPageCard3D },
      { id: 'listings-seller', kind: '3d', label: 'Listings — Seller Storefront', component: ListingsSellerPageCard3D },
      { id: 'listings-favorites', kind: '3d', label: 'Listings — My Favorites', component: ListingsFavoritesPageCard3D },
      { id: 'seller-application-form', kind: '3d', label: 'Seller Application — Form', component: SellerApplicationFormCard3D },
      { id: 'seller-application-review', kind: '3d', label: 'Seller Application — Review', component: SellerApplicationReviewCard3D },
      { id: 'seller-application-status', kind: '3d', label: 'Seller Application — Status', component: SellerApplicationStatusCard3D },
      { id: 'seller-dashboard-profile', kind: '3d', label: 'Seller Dashboard — Profile', component: SellerDashboardProfileCard3D },
      { id: 'seller-dashboard-products', kind: '3d', label: 'Seller Dashboard — Product Builder', component: SellerDashboardProductsCard3D },
      { id: 'seller-dashboard-images', kind: '3d', label: 'Seller Dashboard — Image Pipeline', component: SellerDashboardImagesCard3D },
      { id: 'admin-storefront', kind: '3d', label: 'Admin — Storefront', component: AdminDashboardStorefrontCard3D },
      { id: 'admin-categories', kind: '3d', label: 'Admin — Categories', component: AdminDashboardCategoriesCard3D },
      { id: 'admin-markets', kind: '3d', label: 'Admin — Markets', component: AdminDashboardMarketsCard3D },
      { id: 'moderation-report', kind: '3d', label: 'Moderation — Report Intake', component: ModerationReportCard3D },
      { id: 'moderation-inbox', kind: '3d', label: 'Moderation — Inbox', component: ModerationInboxCard3D },
      { id: 'auth-flow', kind: '3d', label: 'Auth — Sign In & Register', component: AuthenticationFlowCard3D },
      { id: 'auth-settings', kind: '3d', label: 'Auth — Account Settings', component: AuthenticationSettingsCard3D },
    ],
  },
];

export function getCardKitProject(projectId: string): CardKitProjectEntry | undefined {
  return cardKitProjects.find((p) => p.id === projectId);
}

export function getCardKitCard(projectId: string, cardId: string) {
  const project = getCardKitProject(projectId);
  return project?.cards.find((c) => c.id === cardId);
}

export function getCardKitMiniByFeatureSlug(projectId: string, featureSlug: string): CardKitCardEntry | undefined {
  const project = getCardKitProject(projectId);
  return project?.cards.find((c) => c.kind === 'mini' && c.featureSlug === featureSlug);
}
