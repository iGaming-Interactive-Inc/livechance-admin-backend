'use strict'

import { EMAIL_TEMPLATE_CATEGORY } from '../../libs/constants'

export default ({
  /**
   *
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  async up (queryInterface) {
    await queryInterface.bulkInsert('crm_templates', [
      {
        category: EMAIL_TEMPLATE_CATEGORY.WELCOME_ONBOARD,
        subject: 'Welcome Onboard',
        content: `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8">
  <title>Verify your email</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet">
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
      html, body {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          height: 100% !important;
          font-family: "Montserrat", sans-serif;
          font-optical-sizing: auto;
          font-style: normal;
      }

      * {
          -ms-text-size-adjust: 100%;
          -webkit-text-size-adjust: 100%
      }

      table, td {
          mso-table-lspace: 0pt !important;
          mso-table-rspace: 0pt !important;
          border-collapse: collapse !important
      }

      img {
          border: 0;
          outline: none;
          text-decoration: none;
          -ms-interpolation-mode: bicubic;
          display: block
      }

      a {
          text-decoration: none
      }

      /* iOS blue links */
      a[x-apple-data-detectors] {
          color: inherit !important;
          text-decoration: none !important
      }

      /* Mobile */
      @media screen and (max-width: 600px) {
          .container {
              width: 100% !important
          }

          .px {
              padding-left: 16px !important;
              padding-right: 16px !important
          }

          .py {
              padding-top: 16px !important;
              padding-bottom: 16px !important
          }

          .btn a {
              width: 100% !important
          }
      }

      /* Optional dark-mode nudge */
      /*@media (prefers-color-scheme: dark){*/
      /*    .bg{background-color:#0f1433!important}*/
      /*    .card{background-color:#141a44!important}*/
      /*    .txt,.muted,.footer{color:#ffffff!important}*/
      /*    .divider{border-color:rgba(255,255,255,0.18)!important}*/
      /*}*/
  </style>
</head>
<body class="bg" style="margin:0;background:white;">
<!-- Preheader (hidden) -->
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
  Click to verify your email address.
</div>

<center style="width:100%;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
         style="background:white; width: 100%;">
    <tr>
      <td align="center">

        <!-- Header bar -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center"
                style="background:#020922;padding:20px 24px; border-top-left-radius:24px; border-top-right-radius:24px;">
              <!-- Logo: replace src with your hosted asset -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" valign="middle" style="padding:0 8px">
                    <img src="https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Logos/logoFull.png" height="37px"/>
                 </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        <!-- Outer container -->
        <table style="width: 100%">
          <tr>
            <td width="100%" align="center" style="background-color: #E8EDFF; padding: 24px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="max-width:550px;">
                <tr>
                  <td style="height:24px;line-height:24px">&nbsp;</td>
                </tr>

                <!-- Card -->
                <tr>
                  <td class="px py card" style="background:#FFFFFF;border-radius:24px;padding:24px 24px 8px 24px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <!-- Greeting -->
                      <tr>
                        <td class="txt"
                            style="font-size:28px;font-weight:700;line-height:32px;color:#000000;padding-bottom:12px;">
                          Hey <%= name %>,
                        </td>
                      </tr>
                      <!-- Body -->
                      <tr>
                        <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:18px;">
                          Thanks for registering for an account on LiveChance. Before we get started, we need to confirm
                          that this is you. Click below to verify your email address:
                        </td>
                      </tr>

                      <!-- CTA (bulletproof) -->
                      <tr>
                        <td align="left" width="100%" style="padding-bottom:18px; width: 100%;">
                          <!--[if mso]>
                          <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="<%= verifyEmailUrl %>"
                                       style="height:48px;v-text-anchor:middle;width:220px;" arcsize="12%"
                                       strokecolor="#00E0EA" fillcolor="#00E0EA">
                            <w:anchorlock/>
                            <center
                                style="color:#000000;font-size:16px;font-weight:700;">
                              Verify email
                            </center>
                          </v:roundrect>
                          <![endif]-->
                          <!--[if !mso]><!-- -->
                          <a href="<%= verifyEmailUrl %>" class="btn"
                             style="background:#00E0EA;border:1px solid #00E0EA;border-radius:8px;color:#000000;display:inline-block;font-size:16px;font-weight:700;line-height:40px;text-align:center;width:100%;">
                            Verify email
                          </a>
                          <!--<![endif]-->
                        </td>
                      </tr>

                      <!-- Link 1 -->
                      <tr>
                        <td style="padding-bottom:16px;border-bottom:1px solid rgba(0,0,0,0.15);" class="divider">
                          <div class="muted"
                               style="font-size:16px;font-weight:500;line-height:22px;color:#000000;opacity:.7;padding-bottom:8px;">
                            You can also use this link:
                          </div>
                          <a href="<%= verifyEmailUrl %>"
                             style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;word-break:break-all;">
                            <%= verifyEmailUrl %>
                          </a>
                        </td>
                      </tr>

                      <!-- Help -->
                      <tr>
                        <td style="padding-top:18px;padding-bottom:16px;">
                          <span class="txt"
                                style="font-size:16px;font-weight:500;line-height:22px;color:#000000;">Need help?</span>
                          &nbsp;
                          <a href="https://livechance.com/support"
                             style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;">Contact
                            our support team</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="height:24px;line-height:16px">&nbsp;</td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td align="center" style="padding:0 24px 20px;">
                    <div class="footer"
                         style="font-size:16px;font-weight:600;line-height:21px;color:#0F7F84;">
                      Sent by LiveChance @livechanceofficial
                    </div>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
        <!-- /Outer container -->

      </td>
    </tr>
  </table>
</center>
</body>
</html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.WELCOME_AND_VERIFY_EMAIL,
        subject: 'Welcome Onboard',
        content: `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8">
  <title>Verify your email</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet">
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
      html, body {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          height: 100% !important;
          font-family: "Montserrat", sans-serif;
          font-optical-sizing: auto;
          font-style: normal;
      }

      * {
          -ms-text-size-adjust: 100%;
          -webkit-text-size-adjust: 100%
      }

      table, td {
          mso-table-lspace: 0pt !important;
          mso-table-rspace: 0pt !important;
          border-collapse: collapse !important
      }

      img {
          border: 0;
          outline: none;
          text-decoration: none;
          -ms-interpolation-mode: bicubic;
          display: block
      }

      a {
          text-decoration: none
      }

      /* iOS blue links */
      a[x-apple-data-detectors] {
          color: inherit !important;
          text-decoration: none !important
      }

      /* Mobile */
      @media screen and (max-width: 600px) {
          .container {
              width: 100% !important
          }

          .px {
              padding-left: 16px !important;
              padding-right: 16px !important
          }

          .py {
              padding-top: 16px !important;
              padding-bottom: 16px !important
          }

          .btn a {
              width: 100% !important
          }
      }

      /* Optional dark-mode nudge */
      /*@media (prefers-color-scheme: dark){*/
      /*    .bg{background-color:#0f1433!important}*/
      /*    .card{background-color:#141a44!important}*/
      /*    .txt,.muted,.footer{color:#ffffff!important}*/
      /*    .divider{border-color:rgba(255,255,255,0.18)!important}*/
      /*}*/
  </style>
</head>
<body class="bg" style="margin:0;background:white;">
<!-- Preheader (hidden) -->
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
  Click to verify your email address.
</div>

<center style="width:100%;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
         style="background:white; width: 100%;">
    <tr>
      <td align="center">

        <!-- Header bar -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center"
                style="background:#020922;padding:20px 24px; border-top-left-radius:24px; border-top-right-radius:24px;">
              <!-- Logo: replace src with your hosted asset -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" valign="middle" style="padding:0 8px">
                    <img src="https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Logos/logoFull.png" height="37px"/>
                 </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        <!-- Outer container -->
        <table style="width: 100%">
          <tr>
            <td width="100%" align="center" style="background-color: #E8EDFF; padding: 24px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="max-width:550px;">
                <tr>
                  <td style="height:24px;line-height:24px">&nbsp;</td>
                </tr>

                <!-- Card -->
                <tr>
                  <td class="px py card" style="background:#FFFFFF;border-radius:24px;padding:24px 24px 8px 24px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <!-- Greeting -->
                      <tr>
                        <td class="txt"
                            style="font-size:28px;font-weight:700;line-height:32px;color:#000000;padding-bottom:12px;">
                          Hey <%= name %>,
                        </td>
                      </tr>
                      <!-- Body -->
                      <tr>
                        <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:18px;">
                          Thanks for registering for an account on LiveChance. Before we get started, we need to confirm
                          that this is you. Click below to verify your email address:
                        </td>
                      </tr>

                      <!-- CTA (bulletproof) -->
                      <tr>
                        <td align="left" width="100%" style="padding-bottom:18px; width: 100%;">
                          <!--[if mso]>
                          <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="<%= verifyEmailUrl %>"
                                       style="height:48px;v-text-anchor:middle;width:220px;" arcsize="12%"
                                       strokecolor="#00E0EA" fillcolor="#00E0EA">
                            <w:anchorlock/>
                            <center
                                style="color:#000000;font-size:16px;font-weight:700;">
                              Verify email
                            </center>
                          </v:roundrect>
                          <![endif]-->
                          <!--[if !mso]><!-- -->
                          <a href="<%= verifyEmailUrl %>" class="btn"
                             style="background:#00E0EA;border:1px solid #00E0EA;border-radius:8px;color:#000000;display:inline-block;font-size:16px;font-weight:700;line-height:40px;text-align:center;width:100%;">
                            Verify email
                          </a>
                          <!--<![endif]-->
                        </td>
                      </tr>

                      <!-- Link 1 -->
                      <tr>
                        <td style="padding-bottom:16px;border-bottom:1px solid rgba(0,0,0,0.15);" class="divider">
                          <div class="muted"
                               style="font-size:16px;font-weight:500;line-height:22px;color:#000000;opacity:.7;padding-bottom:8px;">
                            You can also use this link:
                          </div>
                          <a href="<%= verifyEmailUrl %>"
                             style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;word-break:break-all;">
                            <%= verifyEmailUrl %>
                          </a>
                        </td>
                      </tr>

                      <!-- Help -->
                      <tr>
                        <td style="padding-top:18px;padding-bottom:16px;">
                          <span class="txt"
                                style="font-size:16px;font-weight:500;line-height:22px;color:#000000;">Need help?</span>
                          &nbsp;
                          <a href="https://livechance.com/support"
                             style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;">Contact
                            our support team</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="height:24px;line-height:16px">&nbsp;</td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td align="center" style="padding:0 24px 20px;">
                    <div class="footer"
                         style="font-size:16px;font-weight:600;line-height:21px;color:#0F7F84;">
                      Sent by LiveChance @livechanceofficial
                    </div>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
        <!-- /Outer container -->

      </td>
    </tr>
  </table>
</center>
</body>
</html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.RESET_PASSWORD,
        subject: 'Reset Password Request',
        content: `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8">
  <title>Verify your email</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet">
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
      html, body {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          height: 100% !important;
          font-family: "Montserrat", sans-serif;
          font-optical-sizing: auto;
          font-style: normal;
      }

      * {
          -ms-text-size-adjust: 100%;
          -webkit-text-size-adjust: 100%
      }

      table, td {
          mso-table-lspace: 0pt !important;
          mso-table-rspace: 0pt !important;
          border-collapse: collapse !important
      }

      img {
          border: 0;
          outline: none;
          text-decoration: none;
          -ms-interpolation-mode: bicubic;
          display: block
      }

      a {
          text-decoration: none
      }

      /* iOS blue links */
      a[x-apple-data-detectors] {
          color: inherit !important;
          text-decoration: none !important
      }

      /* Mobile */
      @media screen and (max-width: 600px) {
          .container {
              width: 100% !important
          }

          .px {
              padding-left: 16px !important;
              padding-right: 16px !important
          }

          .py {
              padding-top: 16px !important;
              padding-bottom: 16px !important
          }

          .btn a {
              width: 100% !important
          }
      }

      /* Optional dark-mode nudge */
      /*@media (prefers-color-scheme: dark){*/
      /*    .bg{background-color:#0f1433!important}*/
      /*    .card{background-color:#141a44!important}*/
      /*    .txt,.muted,.footer{color:#ffffff!important}*/
      /*    .divider{border-color:rgba(255,255,255,0.18)!important}*/
      /*}*/
  </style>
</head>
<body class="bg" style="margin:0;background:white;">
<!-- Preheader (hidden) -->
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
  Click to reset your password
</div>

<center style="width:100%;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
         style="background:white; width: 100%;">
    <tr>
      <td align="center">

        <!-- Header bar -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center"
                style="background:#020922;padding:20px 24px; border-top-left-radius:24px; border-top-right-radius:24px;">
              <!-- Logo: replace src with your hosted asset -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" valign="middle" style="padding:0 8px">
                    <img src="https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Logos/logoFull.png" height="37px"/>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        <!-- Outer container -->
        <table style="width: 100%">
          <tr>
            <td width="100%" align="center" style="background-color: #E8EDFF; padding: 24px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="max-width:550px;">
                <tr>
                  <td style="height:24px;line-height:24px">&nbsp;</td>
                </tr>

                <!-- Card -->
                <tr>
                  <td class="px py card" style="background:#FFFFFF;border-radius:24px;padding:24px 24px 8px 24px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <!-- Greeting -->
                      <tr>
                        <td class="txt"
                            style="font-size:28px;font-weight:700;line-height:32px;color:#000000;padding-bottom:12px;">
                          Hey <%= name %>,
                        </td>
                      </tr>
                      <!-- Body -->
                      <tr>
                        <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:18px;">
                          We've received a request to recover the password on your LiveChance account. Click below to proceed
                        </td>
                      </tr>

                      <!-- CTA (bulletproof) -->
                      <tr>
                        <td align="left" width="100%" style="padding-bottom:18px; width: 100%;">
                          <!--[if mso]>
                          <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="<%= resetPasswordLink %>"
                                       style="height:48px;v-text-anchor:middle;width:220px;" arcsize="12%"
                                       strokecolor="#00E0EA" fillcolor="#00E0EA">
                            <w:anchorlock/>
                            <center
                                style="color:#000000;font-size:16px;font-weight:700;">
                              Reset Password
                            </center>
                          </v:roundrect>
                          <![endif]-->
                          <!--[if !mso]><!-- -->
                          <a href="<%= resetPasswordLink %>" class="btn"
                             style="background:#00E0EA;border:1px solid #00E0EA;border-radius:8px;color:#000000;display:inline-block;font-size:16px;font-weight:700;line-height:40px;text-align:center;width:100%;">
                            Reset Password
                          </a>
                          <!--<![endif]-->
                        </td>
                      </tr>

                      <!-- Link 1 -->
                      <tr>
                        <td style="padding-bottom:16px;border-bottom:1px solid rgba(0,0,0,0.15);" class="divider">
                          <div class="muted"
                               style="font-size:16px;font-weight:500;line-height:22px;color:#000000;opacity:.7;padding-bottom:8px;">
                            You can also use this link:
                          </div>
                          <a href="<%= resetPasswordLink %>"
                             style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;word-break:break-all;">
                            <%= resetPasswordLink %>
                          </a>
                        </td>
                      </tr>

                      <!-- Help -->
                      <tr>
                        <td style="padding-top:18px;padding-bottom:16px;">
                          <span class="txt"
                                style="font-size:16px;font-weight:500;line-height:22px;color:#000000;">Need help?</span>
                          &nbsp;
                          <a href="https://livechance.com/support"
                             style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;">Contact
                            our support team</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="height:24px;line-height:16px">&nbsp;</td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td align="center" style="padding:0 24px 20px;">
                    <div class="footer"
                         style="font-size:16px;font-weight:600;line-height:21px;color:#0F7F84;">
                      Sent by LiveChance @livechanceofficial
                    </div>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
        <!-- /Outer container -->

      </td>
    </tr>
  </table>
</center>
</body>
</html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.WITHDRAW_REQUEST_INITIATED,
        subject: 'Withdraw Request Initiated',
        content: `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8">
  <title>Verify your email</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet">
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
      html, body {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          height: 100% !important;
          font-family: "Montserrat", sans-serif;
          font-optical-sizing: auto;
          font-style: normal;
      }

      * {
          -ms-text-size-adjust: 100%;
          -webkit-text-size-adjust: 100%
      }

      table, td {
          mso-table-lspace: 0pt !important;
          mso-table-rspace: 0pt !important;
          border-collapse: collapse !important
      }

      img {
          border: 0;
          outline: none;
          text-decoration: none;
          -ms-interpolation-mode: bicubic;
          display: block
      }

      a {
          text-decoration: none
      }

      /* iOS blue links */
      a[x-apple-data-detectors] {
          color: inherit !important;
          text-decoration: none !important
      }

      /* Mobile */
      @media screen and (max-width: 600px) {
          .container {
              width: 100% !important
          }

          .px {
              padding-left: 16px !important;
              padding-right: 16px !important
          }

          .py {
              padding-top: 16px !important;
              padding-bottom: 16px !important
          }

          .btn a {
              width: 100% !important
          }
      }

      /* Optional dark-mode nudge */
      /*@media (prefers-color-scheme: dark){*/
      /*    .bg{background-color:#0f1433!important}*/
      /*    .card{background-color:#141a44!important}*/
      /*    .txt,.muted,.footer{color:#ffffff!important}*/
      /*    .divider{border-color:rgba(255,255,255,0.18)!important}*/
      /*}*/
  </style>
</head>
<body class="bg" style="margin:0;background:white;">
<!-- Preheader (hidden) -->
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
  Click to reset your password
</div>

<center style="width:100%;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
         style="background:white; width: 100%;">
    <tr>
      <td align="center">

        <!-- Header bar -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center"
                style="background:#020922;padding:20px 24px; border-top-left-radius:24px; border-top-right-radius:24px;">
              <!-- Logo: replace src with your hosted asset -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" valign="middle" style="padding:0 8px">
                    <img src="https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Logos/logoFull.png" height="37px"/>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        <!-- Outer container -->
        <table style="width: 100%">
          <tr>
            <td width="100%" align="center" style="background-color: #E8EDFF; padding: 24px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="max-width:550px;">
                <tr>
                  <td style="height:24px;line-height:24px">&nbsp;</td>
                </tr>

                <!-- Card -->
                <tr>
                  <td class="px py card" style="background:#FFFFFF;border-radius:24px;padding:24px 24px 8px 24px; border-bottom:1px solid rgba(0,0,0,0.15);">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <!-- Greeting -->
                      <tr>
                        <td class="txt"
                            style="font-size:28px;font-weight:700;line-height:32px;color:#000000;padding-bottom:12px;">
                          Hey <%= name %>,
                        </td>
                      </tr>
                      <!-- Body -->
                      <tr>
                        <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:18px;">
                          Your Redemption Request of amount <%= amount %> <%= currencyCode %> has been Initiated.
                        </td>
                      </tr>

                      <!-- Help -->
                      <tr>
                        <td style="padding-top:18px;padding-bottom:16px;border-top:1px solid rgba(0,0,0,0.15);">
                          <span class="txt"
                                style="font-size:16px;font-weight:500;line-height:22px;color:#000000;">Need help?</span>
                          &nbsp;
                          <a href="https://livechance.com/support"
                             style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;">Contact
                            our support team</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="height:24px;line-height:16px">&nbsp;</td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td align="center" style="padding:0 24px 20px;">
                    <div class="footer"
                         style="font-size:16px;font-weight:600;line-height:21px;color:#0F7F84;">
                      Sent by LiveChance @livechanceofficial
                    </div>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
        <!-- /Outer container -->

      </td>
    </tr>
  </table>
</center>
</body>
</html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.WITHDRAW_REQUEST_REJECTED,
        subject: 'Withdraw Request Rejected',
        content: `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">

<head>
    <meta charset="utf-8">
    <title>Withdraw request rejected</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="x-ua-compatible" content="ie=edge">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet">
    <!--[if mso]>
    <xml>
        <o:OfficeDocumentSettings>
            <o:AllowPNG/>
            <o:PixelsPerInch>96</o:PixelsPerInch>
        </o:OfficeDocumentSettings>
        </o:OfficeDocumentSettings></xml>
    <![endif]-->
    <style>
        html,
        body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            height: 100% !important;
            font-family: "Montserrat", sans-serif;
            font-optical-sizing: auto;
            font-style: normal;
        }

        * {
            -ms-text-size-adjust: 100%;
            -webkit-text-size-adjust: 100%
        }

        table,
        td {
            mso-table-lspace: 0pt !important;
            mso-table-rspace: 0pt !important;
            border-collapse: collapse !important
        }

        img {
            border: 0;
            outline: none;
            text-decoration: none;
            -ms-interpolation-mode: bicubic;
            display: block
        }

        a {
            text-decoration: none
        }

        /* iOS blue links */
        a[x-apple-data-detectors] {
            color: inherit !important;
            text-decoration: none !important
        }

        /* Mobile */
        @media screen and (max-width: 600px) {
            .container {
                width: 100% !important
            }

            .px {
                padding-left: 16px !important;
                padding-right: 16px !important
            }

            .py {
                padding-top: 16px !important;
                padding-bottom: 16px !important
            }

            .btn a {
                width: 100% !important
            }
        }
    </style>
</head>

<body class="bg" style="margin:0;background:white;">
    <!-- Preheader (hidden) -->
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
        Your withdrawal request was rejected.
    </div>

    <center style="width:100%;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
            style="background:white; width: 100%;">
            <tr>
                <td align="center">

                    <!-- Header bar -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                            <td align="center"
                                style="background:#020922;padding:20px 24px; border-top-left-radius:24px; border-top-right-radius:24px;">
                                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                                    <tr>
                                        <td align="center" valign="middle" style="padding:0 8px">
                                            <img src="https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Logos/logoFull.png"
                                                height="37px" />
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>

                    <!-- Outer container -->
                    <table style="width: 100%">
                        <tr>
                            <td width="100%" align="center" style="background-color: #E8EDFF; padding: 24px 0;">
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                                    style="max-width:550px;">
                                    <tr>
                                        <td style="height:24px;line-height:24px">&nbsp;</td>
                                    </tr>

                                    <!-- Card -->
                                    <tr>
                                        <td class="px py card" style="background:#FFFFFF;border-radius:24px;padding:24px 24px 8px 24px;">
                                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                                <!-- Heading -->
                                                <tr>
                                                    <td class="txt"
                                                        style="font-size:24px;font-weight:700;line-height:30px;color:#000000;padding-bottom:12px;">
                                                        Withdraw request rejected
                                                    </td>
                                                </tr>
                                                <!-- Body -->
                                                <tr>
                                                    <td class="txt"
                                                        style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:12px;">
                                                        Hello <%= name %>,
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td class="txt"
                                                        style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:18px;">
                                                        Sorry, your withdrawal request of <%= amount %> <%= currencyCode %> has been declined by
                                                        the admin.
                                                    </td>
                                                </tr>

                                                <!-- Help -->
                                                <tr>
                                                    <td style="padding-top:6px;padding-bottom:16px;border-top:1px solid rgba(0,0,0,0.15);"
                                                        class="divider">
                                                        <span class="txt"
                                                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;">Need help?</span>
                                                        &nbsp;
                                                        <a href="https://livechance.com/support"
                                                            style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;">Contact
                                                            our support team</a>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>

                                    <tr>
                                        <td style="height:24px;line-height:16px">&nbsp;</td>
                                    </tr>

                                    <!-- Footer -->
                                    <tr>
                                        <td align="center" style="padding:0 24px 20px;">
                                            <div class="footer" style="font-size:16px;font-weight:600;line-height:21px;color:#0F7F84;">
                                                Sent by LiveChance @livechanceofficial
                                            </div>
                                        </td>
                                    </tr>

                                </table>
                            </td>
                        </tr>
                    </table>
                    <!-- /Outer container -->

                </td>
            </tr>
        </table>
    </center>
</body>

</html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.WITHDRAW_REQUEST_SUCCESS,
        subject: 'Withdraw Completed',
        content: `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta charset="utf-8">
  <title>Withdraw completed</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
    rel="stylesheet">
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
    html,
    body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      height: 100% !important;
      font-family: "Montserrat", sans-serif;
      font-optical-sizing: auto;
      font-style: normal;
    }

    * {
      -ms-text-size-adjust: 100%;
      -webkit-text-size-adjust: 100%
    }

    table,
    td {
      mso-table-lspace: 0pt !important;
      mso-table-rspace: 0pt !important;
      border-collapse: collapse !important
    }

    img {
      border: 0;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
      display: block
    }

    a {
      text-decoration: none
    }

    /* iOS blue links */
    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: none !important
    }

    /* Mobile */
    @media screen and (max-width: 600px) {
      .container {
        width: 100% !important
      }

      .px {
        padding-left: 16px !important;
        padding-right: 16px !important
      }

      .py {
        padding-top: 16px !important;
        padding-bottom: 16px !important
      }

      .btn a {
        width: 100% !important
      }
    }
  </style>
</head>

<body class="bg" style="margin:0;background:white;">
  <!-- Preheader (hidden) -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    Your withdrawal has been completed.
  </div>

  <center style="width:100%;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
      style="background:white; width: 100%;">
      <tr>
        <td align="center">

          <!-- Header bar -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td align="center"
                style="background:#020922;padding:20px 24px; border-top-left-radius:24px; border-top-right-radius:24px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" valign="middle" style="padding:0 8px">
                      <img src="https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Logos/logoFull.png"
                        height="37px" />
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <!-- Outer container -->
          <table style="width: 100%">
            <tr>
              <td width="100%" align="center" style="background-color: #E8EDFF; padding: 24px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                  style="max-width:550px;">
                  <tr>
                    <td style="height:24px;line-height:24px">&nbsp;</td>
                  </tr>

                  <!-- Card -->
                  <tr>
                    <td class="px py card" style="background:#FFFFFF;border-radius:24px;padding:24px 24px 8px 24px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <!-- Heading -->
                        <tr>
                          <td class="txt"
                            style="font-size:24px;font-weight:700;line-height:30px;color:#000000;padding-bottom:12px;">
                            Withdraw completed
                          </td>
                        </tr>
                        <!-- Body -->
                        <tr>
                          <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:12px;">
                            Hello <%= name %>,
                          </td>
                        </tr>
                        <tr>
                          <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:18px;">
                            Your withdrawal of <%= amount %> <%= currencyCode %> has been completed.
                          </td>
                        </tr>

                        <!-- Help -->
                        <tr>
                          <td style="padding-top:6px;padding-bottom:16px;border-top:1px solid rgba(0,0,0,0.15);"
                            class="divider">
                            <span class="txt"
                              style="font-size:16px;font-weight:500;line-height:22px;color:#000000;">Need help?</span>
                            &nbsp;
                            <a href="https://livechance.com/support"
                              style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;">Contact
                              our support team</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="height:24px;line-height:16px">&nbsp;</td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td align="center" style="padding:0 24px 20px;">
                      <div class="footer" style="font-size:16px;font-weight:600;line-height:21px;color:#0F7F84;">
                        Sent by LiveChance @livechanceofficial
                      </div>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
          <!-- /Outer container -->

        </td>
      </tr>
    </table>
  </center>
</body>

</html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.WITHDRAW_REQUEST_FAILED,
        subject: 'Withdraw Request Failed',
        content: `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta charset="utf-8">
  <title>Withdraw request failed</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
    rel="stylesheet">
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
    html,
    body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      height: 100% !important;
      font-family: "Montserrat", sans-serif;
      font-optical-sizing: auto;
      font-style: normal;
    }

    * {
      -ms-text-size-adjust: 100%;
      -webkit-text-size-adjust: 100%
    }

    table,
    td {
      mso-table-lspace: 0pt !important;
      mso-table-rspace: 0pt !important;
      border-collapse: collapse !important
    }

    img {
      border: 0;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
      display: block
    }

    a {
      text-decoration: none
    }

    /* iOS blue links */
    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: none !important
    }

    /* Mobile */
    @media screen and (max-width: 600px) {
      .container {
        width: 100% !important
      }

      .px {
        padding-left: 16px !important;
        padding-right: 16px !important
      }

      .py {
        padding-top: 16px !important;
        padding-bottom: 16px !important
      }

      .btn a {
        width: 100% !important
      }
    }
  </style>
</head>

<body class="bg" style="margin:0;background:white;">
  <!-- Preheader (hidden) -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    Your withdrawal request failed.
  </div>

  <center style="width:100%;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
      style="background:white; width: 100%;">
      <tr>
        <td align="center">

          <!-- Header bar -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td align="center"
                style="background:#020922;padding:20px 24px; border-top-left-radius:24px; border-top-right-radius:24px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" valign="middle" style="padding:0 8px">
                      <img src="https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Logos/logoFull.png"
                        height="37px" />
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <!-- Outer container -->
          <table style="width: 100%">
            <tr>
              <td width="100%" align="center" style="background-color: #E8EDFF; padding: 24px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                  style="max-width:550px;">
                  <tr>
                    <td style="height:24px;line-height:24px">&nbsp;</td>
                  </tr>

                  <!-- Card -->
                  <tr>
                    <td class="px py card" style="background:#FFFFFF;border-radius:24px;padding:24px 24px 8px 24px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <!-- Heading -->
                        <tr>
                          <td class="txt"
                            style="font-size:24px;font-weight:700;line-height:30px;color:#000000;padding-bottom:12px;">
                            Withdraw request failed
                          </td>
                        </tr>
                        <!-- Body -->
                        <tr>
                          <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:12px;">
                            Hello <%= name %>,
                          </td>
                        </tr>
                        <tr>
                          <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:18px;">
                            Your withdrawal request for <%= amount %> <%= currencyCode %> failed. The amount will be
                            returned to your wallet.
                          </td>
                        </tr>

                        <!-- Help -->
                        <tr>
                          <td style="padding-top:6px;padding-bottom:16px;border-top:1px solid rgba(0,0,0,0.15);"
                            class="divider">
                            <span class="txt"
                              style="font-size:16px;font-weight:500;line-height:22px;color:#000000;">Need help?</span>
                            &nbsp;
                            <a href="https://livechance.com/support"
                              style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;">Contact
                              our support team</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="height:24px;line-height:16px">&nbsp;</td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td align="center" style="padding:0 24px 20px;">
                      <div class="footer" style="font-size:16px;font-weight:600;line-height:21px;color:#0F7F84;">
                        Sent by LiveChance @livechanceofficial
                      </div>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
          <!-- /Outer container -->

        </td>
      </tr>
    </table>
  </center>
</body>

</html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.KYC_VERIFIED_INITIATED,
        subject: 'KYC Completed',
        content: `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta charset="utf-8">
  <title>KYC verification completed</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
    rel="stylesheet">
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
    html,
    body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      height: 100% !important;
      font-family: "Montserrat", sans-serif;
      font-optical-sizing: auto;
      font-style: normal;
    }

    * {
      -ms-text-size-adjust: 100%;
      -webkit-text-size-adjust: 100%
    }

    table,
    td {
      mso-table-lspace: 0pt !important;
      mso-table-rspace: 0pt !important;
      border-collapse: collapse !important
    }

    img {
      border: 0;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
      display: block
    }

    a {
      text-decoration: none
    }

    /* iOS blue links */
    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: none !important
    }

    /* Mobile */
    @media screen and (max-width: 600px) {
      .container {
        width: 100% !important
      }

      .px {
        padding-left: 16px !important;
        padding-right: 16px !important
      }

      .py {
        padding-top: 16px !important;
        padding-bottom: 16px !important
      }

      .btn a {
        width: 100% !important
      }
    }
  </style>
</head>

<body class="bg" style="margin:0;background:white;">
  <!-- Preheader (hidden) -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    Your KYC verification is complete.
  </div>

  <center style="width:100%;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
      style="background:white; width: 100%;">
      <tr>
        <td align="center">

          <!-- Header bar -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td align="center"
                style="background:#020922;padding:20px 24px; border-top-left-radius:24px; border-top-right-radius:24px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" valign="middle" style="padding:0 8px">
                      <img src="https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Logos/logoFull.png"
                        height="37px" />
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <!-- Outer container -->
          <table style="width: 100%">
            <tr>
              <td width="100%" align="center" style="background-color: #E8EDFF; padding: 24px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                  style="max-width:550px;">
                  <tr>
                    <td style="height:24px;line-height:24px">&nbsp;</td>
                  </tr>

                  <!-- Card -->
                  <tr>
                    <td class="px py card" style="background:#FFFFFF;border-radius:24px;padding:24px 24px 8px 24px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <!-- Heading -->
                        <tr>
                          <td class="txt"
                            style="font-size:24px;font-weight:700;line-height:30px;color:#000000;padding-bottom:12px;">
                            KYC verification completed
                          </td>
                        </tr>
                        <!-- Body -->
                        <tr>
                          <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:12px;">
                            Hello <%= name %>,
                          </td>
                        </tr>
                        <tr>
                          <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:18px;">
                            Your KYC verification has been completed successfully. You now have full access to your
                            account features.
                          </td>
                        </tr>

                        <!-- Help -->
                        <tr>
                          <td style="padding-top:6px;padding-bottom:16px;border-top:1px solid rgba(0,0,0,0.15);"
                            class="divider">
                            <span class="txt"
                              style="font-size:16px;font-weight:500;line-height:22px;color:#000000;">Need help?</span>
                            &nbsp;
                            <a href="https://livechance.com/support"
                              style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;">Contact
                              our support team</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="height:24px;line-height:16px">&nbsp;</td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td align="center" style="padding:0 24px 20px;">
                      <div class="footer" style="font-size:16px;font-weight:600;line-height:21px;color:#0F7F84;">
                        Sent by LiveChance @livechanceofficial
                      </div>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
          <!-- /Outer container -->

        </td>
      </tr>
    </table>
  </center>
</body>

</html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.KYC_VERIFIED_SUCCESS,
        subject: 'KYC Failed',
        content: `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta charset="utf-8">
  <title>KYC verification failed</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
    rel="stylesheet">
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
    html,
    body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      height: 100% !important;
      font-family: "Montserrat", sans-serif;
      font-optical-sizing: auto;
      font-style: normal;
    }

    * {
      -ms-text-size-adjust: 100%;
      -webkit-text-size-adjust: 100%
    }

    table,
    td {
      mso-table-lspace: 0pt !important;
      mso-table-rspace: 0pt !important;
      border-collapse: collapse !important
    }

    img {
      border: 0;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
      display: block
    }

    a {
      text-decoration: none
    }

    /* iOS blue links */
    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: none !important
    }

    /* Mobile */
    @media screen and (max-width: 600px) {
      .container {
        width: 100% !important
      }

      .px {
        padding-left: 16px !important;
        padding-right: 16px !important
      }

      .py {
        padding-top: 16px !important;
        padding-bottom: 16px !important
      }

      .btn a {
        width: 100% !important
      }
    }
  </style>
</head>

<body class="bg" style="margin:0;background:white;">
  <!-- Preheader (hidden) -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    Your KYC verification could not be completed.
  </div>

  <center style="width:100%;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
      style="background:white; width: 100%;">
      <tr>
        <td align="center">

          <!-- Header bar -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td align="center"
                style="background:#020922;padding:20px 24px; border-top-left-radius:24px; border-top-right-radius:24px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" valign="middle" style="padding:0 8px">
                      <img src="https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Logos/logoFull.png"
                        height="37px" />
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <!-- Outer container -->
          <table style="width: 100%">
            <tr>
              <td width="100%" align="center" style="background-color: #E8EDFF; padding: 24px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                  style="max-width:550px;">
                  <tr>
                    <td style="height:24px;line-height:24px">&nbsp;</td>
                  </tr>

                  <!-- Card -->
                  <tr>
                    <td class="px py card" style="background:#FFFFFF;border-radius:24px;padding:24px 24px 8px 24px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <!-- Heading -->
                        <tr>
                          <td class="txt"
                            style="font-size:24px;font-weight:700;line-height:30px;color:#000000;padding-bottom:12px;">
                            KYC verification failed
                          </td>
                        </tr>
                        <!-- Body -->
                        <tr>
                          <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:12px;">
                            Hello <%= name %>,
                          </td>
                        </tr>
                        <tr>
                          <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:18px;">
                            We couldn't complete your KYC verification. Please review your documents and try again.
                          </td>
                        </tr>

                        <!-- Help -->
                        <tr>
                          <td style="padding-top:6px;padding-bottom:16px;border-top:1px solid rgba(0,0,0,0.15);"
                            class="divider">
                            <span class="txt"
                              style="font-size:16px;font-weight:500;line-height:22px;color:#000000;">Need help?</span>
                            &nbsp;
                            <a href="https://livechance.com/support"
                              style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;">Contact
                              our support team</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="height:24px;line-height:16px">&nbsp;</td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td align="center" style="padding:0 24px 20px;">
                      <div class="footer" style="font-size:16px;font-weight:600;line-height:21px;color:#0F7F84;">
                        Sent by LiveChance @livechanceofficial
                      </div>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
          <!-- /Outer container -->

        </td>
      </tr>
    </table>
  </center>
</body>

</html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.ADMIN_CREATED,
        subject: 'Welcome Admin Onboard',
        content: `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta charset="utf-8">
  <title>Admin user onboard</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
    rel="stylesheet">
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
    html,
    body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      height: 100% !important;
      font-family: "Montserrat", sans-serif;
      font-optical-sizing: auto;
      font-style: normal;
    }

    * {
      -ms-text-size-adjust: 100%;
      -webkit-text-size-adjust: 100%
    }

    table,
    td {
      mso-table-lspace: 0pt !important;
      mso-table-rspace: 0pt !important;
      border-collapse: collapse !important
    }

    img {
      border: 0;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
      display: block
    }

    a {
      text-decoration: none
    }

    /* iOS blue links */
    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: none !important
    }

    /* Mobile */
    @media screen and (max-width: 600px) {
      .container {
        width: 100% !important
      }

      .px {
        padding-left: 16px !important;
        padding-right: 16px !important
      }

      .py {
        padding-top: 16px !important;
        padding-bottom: 16px !important
      }

      .btn a {
        width: 100% !important
      }
    }
  </style>
</head>

<body class="bg" style="margin:0;background:white;">
  <!-- Preheader (hidden) -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    You have been registered as an admin on LiveChance.
  </div>

  <center style="width:100%;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
      style="background:white; width: 100%;">
      <tr>
        <td align="center">

          <!-- Header bar -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td align="center"
                style="background:#020922;padding:20px 24px; border-top-left-radius:24px; border-top-right-radius:24px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" valign="middle" style="padding:0 8px">
                      <img src="https://livechance-stage-storage.s3.us-east-1.amazonaws.com/assets/Logos/logoFull.png"
                        height="37px" />
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <!-- Outer container -->
          <table style="width: 100%">
            <tr>
              <td width="100%" align="center" style="background-color: #E8EDFF; padding: 24px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                  style="max-width:550px;">
                  <tr>
                    <td style="height:24px;line-height:24px">&nbsp;</td>
                  </tr>

                  <!-- Card -->
                  <tr>
                    <td class="px py card" style="background:#FFFFFF;border-radius:24px;padding:24px 24px 8px 24px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <!-- Greeting -->
                        <tr>
                          <td class="txt"
                            style="font-size:24px;font-weight:700;line-height:30px;color:#000000;padding-bottom:12px;">
                            Admin access granted
                          </td>
                        </tr>
                        <tr>
                          <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:12px;">
                            Hello <%= name %>,
                          </td>
                        </tr>
                        <tr>
                          <td class="txt"
                            style="font-size:16px;font-weight:500;line-height:22px;color:#000000;padding-bottom:18px;">
                            You have been registered as an admin on LiveChance.
                          </td>
                        </tr>

                        <!-- Help -->
                        <tr>
                          <td style="padding-top:6px;padding-bottom:16px;border-top:1px solid rgba(0,0,0,0.15);"
                            class="divider">
                            <span class="txt"
                              style="font-size:16px;font-weight:500;line-height:22px;color:#000000;">Need help?</span>
                            &nbsp;
                            <a href="https://livechance.com/support"
                              style="font-size:16px;font-weight:600;line-height:22px;color:#1D28C1;">Contact
                              our support team</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="height:24px;line-height:16px">&nbsp;</td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td align="center" style="padding:0 24px 20px;">
                      <div class="footer" style="font-size:16px;font-weight:600;line-height:21px;color:#0F7F84;">
                        Sent by LiveChance @livechanceofficial
                      </div>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
          <!-- /Outer container -->

        </td>
      </tr>
    </table>
  </center>
</body>

</html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.bulkDelete('crm_templates', null, {})
  }
})
