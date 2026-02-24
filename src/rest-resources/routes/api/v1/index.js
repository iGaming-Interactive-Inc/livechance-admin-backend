import express from 'express'
import authRoutes from './auth.routes'
import demoRoutes from './demo.routes'
import reportsRoutes from './report.routes'
import transactionRoutes from './transaction.routes'
import adminRoutes from './admin.routes'
import usersRoutes from './users.routes'
import dashboardRoutes from './dashboard.routes'
import affiliatesRoutes from './affiliates.routes'
import adSponsorRoutes from './adSponsors.routes'
import bannersRoutes from './banners.routes'
import crmRoutes from './crm.routes'
import cmsRoutes from './cms.routes'
import assetsRoutes from './asset.routes'
import withdrawRequestRoutes from './withdrawRequest.routes'
import gameRoutes from './game.routes'
import currencyRoutes from './currency.routes'
import walletRoutes from './wallet.routes'
import bonusRoutes from './bonus.routes'
import gameImagesRoutes from './gameImages.routes'
import wonderGirlsRoutes from './wonderGirls.routes'
// import st8CasinoRoutes from './st8Casino.routes'
import partnerRoutes from './partner.routes'
import cryptoPayWithdrawRequestRoutes from './cryptopayWithdrawRequest.routes'
import feedbackRoutes from './feedback.routes'
import streamingRoutes from './streaming.routes'
import casinoRoutes from './casino.routes'
import announcementRoutes from './announcement.routes'
import balanceAdjustmentRoutes from './balanceAdjustment.routes'
import providerRoutes from './provider.routes'
import betterStackRoutes from './betterStack.route'
import sweepPackageRoutes from './sweepPackage.routes'
import vegasSoftwareAdminRoutes from './vegasSoftwareAdmin.routes'
import moderationRoutes from './moderation.routes'
import tequityOriginalsAdminRoutes from './tequityOriginalsAdmin.routes'
import iBankrollRoutes from './iBankroll.routes'
import rgsRoutes from './rgs.routes'
import breezePayoutRoutes from './breezePayout.routes'

const v1Router = express.Router()

v1Router.use('/demo', demoRoutes)
v1Router.use('/auth', authRoutes)
v1Router.use('/admins', adminRoutes)
v1Router.use('/host', streamingRoutes)
v1Router.use('/users', usersRoutes)
v1Router.use('/ad-sponsors', adSponsorRoutes)
v1Router.use('/report', reportsRoutes)
v1Router.use('/transactions', transactionRoutes)
v1Router.use('/dashboard', dashboardRoutes)
v1Router.use('/affiliates', affiliatesRoutes)
v1Router.use('/banners', bannersRoutes)
v1Router.use('/crm', crmRoutes)
v1Router.use('/cms', cmsRoutes)
v1Router.use('/assets', assetsRoutes)
v1Router.use('/withdraw-request', withdrawRequestRoutes)
v1Router.use('/cryptopay-withdraw-request', cryptoPayWithdrawRequestRoutes)
v1Router.use('/games', gameRoutes)
v1Router.use('/currencies', currencyRoutes)
v1Router.use('/wallets', walletRoutes)
v1Router.use('/bonus', bonusRoutes)
v1Router.use('/game-images', gameImagesRoutes)
v1Router.use('/wonder-girls', wonderGirlsRoutes)
// v1Router.use('/st8', st8CasinoRoutes)
v1Router.use('/partners', partnerRoutes)
v1Router.use('/feedbacks', feedbackRoutes)
v1Router.use('/casino', casinoRoutes)
v1Router.use('/announcement', announcementRoutes)
v1Router.use('/balance-adjustment', balanceAdjustmentRoutes)
v1Router.use('/provider', providerRoutes)
v1Router.use('/betterStack', betterStackRoutes)
v1Router.use('/sweep-packages', sweepPackageRoutes)
v1Router.use('/vegas-software', vegasSoftwareAdminRoutes)
v1Router.use('/moderation', moderationRoutes)
v1Router.use('/tequity-originals', tequityOriginalsAdminRoutes)
v1Router.use('/ibankroll', iBankrollRoutes)
v1Router.use('/rgs', rgsRoutes)
v1Router.use('/breeze-payouts', breezePayoutRoutes)
export default v1Router
