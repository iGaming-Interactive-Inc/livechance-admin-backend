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
         content: `<!DOCTYPE html>
        <html>
        <head>
          <style type="text/css">
            @font-face {
              font-family: 'Myriad Pro';
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot');
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot?#iefix') format('embedded-opentype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff2') format('woff2'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff') format('woff'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.ttf') format('truetype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.svg#MyriadPro-Regular') format('svg');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            /* Take care of image borders and formatting */

            img {
              max-width: 600px;
              outline: none;
              text-decoration: none;
              -ms-interpolation-mode: bicubic;
            }

            html {
              margin: 0;
              padding: 0;
            }

            a {
              text-decoration: none;
              border: 0;
              outline: none;
              color: #bbbbbb;
            }

            a img {
              border: none;
            }

            /* General styling */

            td,
            h1,
            h2,
            h3 {
              font-family: 'Myriad Pro', sans-serif;
              font-weight: 400;
            }

            td {
              /* text-align: center; */
            }

            body {
              -webkit-font-smoothing: antialiased;
              -webkit-text-size-adjust: none;
              width: 100%;
              height: 100%;
              color: #666;
              background: #fff;
              font-size: 16px;
              height: 100vh;
              width: 100%;
              padding: 0px;
              margin: 0px;
            }

            table {
              border-collapse: collapse !important;
            }

            .headline {
              color: #050a20;
              font-size: 28px;
            }

            .force-full-width {
              width: 100% !important;
            }
          </style>
          <style media="screen" type="text/css">
            @media screen {

              td,
              h1,
              h2,
              h3 {
                font-family: 'Myriad Pro', sans-serif;
              }
            }
          </style>
          <style media="only screen and (max-width: 480px)" type="text/css">
            /* Mobile styles */
            @media only screen and (max-width: 480px) {

              table[class="w320"] {
                width: 100% !important;
              }
            }
          </style>
        </head>

        <body bgcolor="#fff" class="body" style="margin:0; display:block; background:#ffffff; -webkit-text-size-adjust:none">
          <table align="left" cellpadding="0" cellspacing="0" height="100%" width="100%">
            <tbody>
              <tr>
                <td align="left" bgcolor="#fff" valign="top" width="100%">
                  <table cellpadding="0" cellspacing="0" class="w320"
                    style="margin: 0 auto;margin-top: 50px;margin-bottom: 50px;box-shadow: 0 1px 53px rgb(171 171 171 / 12%), 0 1px 12px rgb(205 205 205 / 24%);"
                    width="100%">
                    <tbody>
                      <tr>
                        <td align="left" valign="top">
                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" style="margin: 0 auto; width: 100%;">
                            <tbody style="margin-top: 15px;">
                              <tr>
                                <td style="padding: 40px 20px 30px;background: linear-gradient(to right, #001033, #000000);">
                                  <div style="width: 75%;margin: auto;">
                                    <img alt="After hours logo" height="80"
                                    src="https://afterhours-dev-storage.s3.us-east-1.amazonaws.com/footer-logo.png">
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style="height: 55px;background: linear-gradient(177deg, #001033 9%, #000000 37%, white 38%, white 100%)">
                                </td>
                              </tr>
                              <tr>
                                <td class="headline">
                                  <div style="width: 75%;margin: auto;">
                                    Welcome to <span style="font-weight: 600;"><%= appName %>!</span>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <table cellpadding="0" cellspacing="0" style="margin: 15px auto;" width="75%">
                                    <tbody>
                                      <tr>
                                        <td style="color:#444; font-weight: 400;"><br>
                                          Hello <span style="font-size: 18px;font-weight: 700;">👋 <%= name %> </span> You
                                          have signed up successfully.<br><br>
                                          Click on the below button to access your account.<br>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <div style="width: 75%;margin:auto;">
                                  <div style="margin-top: 25px;">
                                    <a style="background-color: #773bb8;border-radius:4px;color:#fff;display:inline-block;font-family: Myriad Pro, sans-serif;font-size:22px;font-weight:500;line-height:50px;text-align:center;text-decoration:none;width:250px;-webkit-text-size-adjust:none;"
                                      href="<%= loginPageUrl %>">Go to login</a>
                                  </div>
                                  <br>
                                  <p>You can also use this link</p>
                                  <a href="<%= loginPageUrl %>"
                                    style="color:#0f49ff;font-size: 14px;"><%= loginPageUrl %></a>
                                  </div>
                                </td>
                              </tr>
                            </tbody>

                          </table>

                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" class="force-full-width"
                            style="margin: 0 auto; margin-bottom: 5px:">
                            <tbody>
                              <tr>
                                <td style="color:#444;">
                                  <p style="width: 75%;margin: 25px auto;font-size: 14px;">
                                    If you didn't register on <%= appName %>,
                                    please ignore this email to ensure no further action.
                                  </p>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </body>

        </html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.WELCOME_AND_VERIFY_EMAIL,
        subject: 'Welcome Onboard',
        content: `<!DOCTYPE html>
        <html>
        <head>
          <style type="text/css">
            @font-face {
              font-family: 'Myriad Pro';
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot');
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot?#iefix') format('embedded-opentype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff2') format('woff2'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff') format('woff'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.ttf') format('truetype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.svg#MyriadPro-Regular') format('svg');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            /* Take care of image borders and formatting */

            img {
              max-width: 600px;
              outline: none;
              text-decoration: none;
              -ms-interpolation-mode: bicubic;
            }

            html {
              margin: 0;
              padding: 0;
            }

            a {
              text-decoration: none;
              border: 0;
              outline: none;
              color: #bbbbbb;
            }

            a img {
              border: none;
            }

            /* General styling */

            td,
            h1,
            h2,
            h3 {
              font-family: 'Myriad Pro', sans-serif;
              font-weight: 400;
            }

            td {
              /* text-align: center; */
            }

            body {
              -webkit-font-smoothing: antialiased;
              -webkit-text-size-adjust: none;
              width: 100%;
              height: 100%;
              color: #666;
              background: #fff;
              font-size: 16px;
              height: 100vh;
              width: 100%;
              padding: 0px;
              margin: 0px;
            }

            table {
              border-collapse: collapse !important;
            }

            .headline {
              color: #050a20;
              font-size: 28px;
            }

            .force-full-width {
              width: 100% !important;
            }
          </style>
          <style media="screen" type="text/css">
            @media screen {

              td,
              h1,
              h2,
              h3 {
                font-family: 'Myriad Pro', sans-serif;
              }
            }
          </style>
          <style media="only screen and (max-width: 480px)" type="text/css">
            /* Mobile styles */
            @media only screen and (max-width: 480px) {

              table[class="w320"] {
                width: 100% !important;
              }
            }
          </style>
        </head>

        <body bgcolor="#fff" class="body" style="margin:0; display:block; background:#ffffff; -webkit-text-size-adjust:none">
          <table align="left" cellpadding="0" cellspacing="0" height="100%" width="100%">
            <tbody>
              <tr>
                <td align="left" bgcolor="#fff" valign="top" width="100%">
                  <table cellpadding="0" cellspacing="0" class="w320"
                    style="margin: 0 auto;margin-top: 50px;margin-bottom: 50px;box-shadow: 0 1px 53px rgb(171 171 171 / 12%), 0 1px 12px rgb(205 205 205 / 24%);"
                    width="100%">
                    <tbody>
                      <tr>
                        <td align="left" valign="top">
                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" style="margin: 0 auto; width: 100%;">
                            <tbody style="margin-top: 15px;">
                              <tr>
                                <td style="padding: 40px 20px 30px;background: linear-gradient(to right, #001033, #000000);">
                                  <div style="width: 75%;margin: auto;">
                                    <img alt="After hours logo" height="80"
                                    src="https://afterhours-dev-storage.s3.us-east-1.amazonaws.com/footer-logo.png">
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style="height: 55px;background: linear-gradient(177deg, #001033 9%, #000000 37%, white 38%, white 100%)">
                                </td>
                              </tr>
                              <tr>
                                <td class="headline">
                                  <div style="width: 75%;margin: auto;">
                                    Welcome to <span style="font-weight: 600;"><%= appName %>!</span>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <table cellpadding="0" cellspacing="0" style="margin: 15px auto;" width="75%">
                                    <tbody>
                                      <tr>
                                        <td style="color:#444; font-weight: 400;"><br>
                                          Hello <span style="font-size: 18px;font-weight: 700;">👋 <%= name %> </span> You
                                          have signed up successfully.<br><br>
                                          Please click the button below to verify the email <a href="#"
                                            style="color:#c65d6e;font-style: italic;"><%= email %></a>, giving
                                          you complete
                                          access to games.<br>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <div style="width: 75%;margin:auto;">
                                  <div style="margin-top: 25px;">
                                    <a style="background-color: #773bb8;border-radius:4px;color:#fff;display:inline-block;font-family: Myriad Pro, sans-serif;font-size:22px;font-weight:500;line-height:50px;text-align:center;text-decoration:none;width:250px;-webkit-text-size-adjust:none;"
                                      href="<%= verifyEmailUrl %>">Verify Email</a>
                                  </div>
                                  <br>
                                  <p>You can also use this link</p>
                                  <a href="<%= verifyEmailUrl %>"
                                    style="color:#0f49ff;font-size: 14px;"><%= verifyEmailUrl %></a>
                                  </div>
                                </td>
                              </tr>
                            </tbody>

                          </table>

                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" class="force-full-width"
                            style="margin: 0 auto; margin-bottom: 5px:">
                            <tbody>
                              <tr>
                                <td style="color:#444;">
                                  <p style="width: 75%;margin: 25px auto;font-size: 14px;">
                                    If you didn't register on <%= appName %>,
                                    please ignore this email to ensure no further action.
                                  </p>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </body>

        </html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.RESET_PASSWORD,
        subject: 'Reset Password Request',
         content: `<!DOCTYPE html>
        <html>
        <head>
          <style type="text/css">
            @font-face {
              font-family: 'Myriad Pro';
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot');
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot?#iefix') format('embedded-opentype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff2') format('woff2'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff') format('woff'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.ttf') format('truetype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.svg#MyriadPro-Regular') format('svg');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            /* Take care of image borders and formatting */

            img {
              max-width: 600px;
              outline: none;
              text-decoration: none;
              -ms-interpolation-mode: bicubic;
            }

            html {
              margin: 0;
              padding: 0;
            }

            a {
              text-decoration: none;
              border: 0;
              outline: none;
              color: #bbbbbb;
            }

            a img {
              border: none;
            }

            /* General styling */

            td,
            h1,
            h2,
            h3 {
              font-family: 'Myriad Pro', sans-serif;
              font-weight: 400;
            }

            td {
              /* text-align: center; */
            }

            body {
              -webkit-font-smoothing: antialiased;
              -webkit-text-size-adjust: none;
              width: 100%;
              height: 100%;
              color: #666;
              background: #fff;
              font-size: 16px;
              height: 100vh;
              width: 100%;
              padding: 0px;
              margin: 0px;
            }

            table {
              border-collapse: collapse !important;
            }

            .headline {
              color: #050a20;
              font-size: 28px;
            }

            .force-full-width {
              width: 100% !important;
            }
          </style>
          <style media="screen" type="text/css">
            @media screen {

              td,
              h1,
              h2,
              h3 {
                font-family: 'Myriad Pro', sans-serif;
              }
            }
          </style>
          <style media="only screen and (max-width: 480px)" type="text/css">
            /* Mobile styles */
            @media only screen and (max-width: 480px) {

              table[class="w320"] {
                width: 100% !important;
              }
            }
          </style>
        </head>

        <body bgcolor="#fff" class="body" style="margin:0; display:block; background:#ffffff; -webkit-text-size-adjust:none">
          <table align="left" cellpadding="0" cellspacing="0" height="100%" width="100%">
            <tbody>
              <tr>
                <td align="left" bgcolor="#fff" valign="top" width="100%">
                  <table cellpadding="0" cellspacing="0" class="w320"
                    style="margin: 0 auto;margin-top: 50px;margin-bottom: 50px;box-shadow: 0 1px 53px rgb(171 171 171 / 12%), 0 1px 12px rgb(205 205 205 / 24%);"
                    width="100%">
                    <tbody>
                      <tr>
                        <td align="left" valign="top">
                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" style="margin: 0 auto; width: 100%;">
                            <tbody style="margin-top: 15px;">
                              <tr>
                                <td style="padding: 40px 20px 30px;background: linear-gradient(to right, #001033, #000000);">
                                  <div style="width: 75%;margin: auto;">
                                    <img alt="After hours logo" height="80"
                                    src="https://afterhours-dev-storage.s3.us-east-1.amazonaws.com/footer-logo.png">
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style="height: 55px;background: linear-gradient(177deg, #001033 9%, #000000 37%, white 38%, white 100%)">
                                </td>
                              </tr>
                              <tr>
                                <td class="headline">
                                  <div style="width: 75%;margin: auto;">
                                    <span style="font-weight: 600;">Reset Password Request</span>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <table cellpadding="0" cellspacing="0" style="margin: 15px auto;" width="75%">
                                    <tbody>
                                      <tr>
                                        <td style="color:#444; font-weight: 400;"><br>
                                          Hello <span style="font-size: 18px;font-weight: 700;">👋 <%= name %> </span><br><br>
                                          We've received a request to recover password on your <%= appName %> account. Click below to procceed <a href="#"
                                            style="color:#c65d6e;font-style: italic;"></a><br>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <div style="width: 75%;margin:auto;">
                                  <div style="margin-top: 25px;">
                                    <a style="background-color: #773bb8;border-radius:4px;color:#fff;display:inline-block;font-family: Myriad Pro, sans-serif;font-size:22px;font-weight:500;line-height:50px;text-align:center;text-decoration:none;width:250px;-webkit-text-size-adjust:none;"
                                      href="<%= resetPasswordLink %>">Reset Password</a>
                                  </div>
                                  <br>
                                  <p>You can also use this link</p>
                                  <a href="<%= resetPasswordLink %>"
                                    style="color:#0f49ff;font-size: 14px;"><%= resetPasswordLink %></a>
                                  </div>
                                </td>
                              </tr>
                            </tbody>

                          </table>

                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" class="force-full-width"
                            style="margin: 0 auto; margin-bottom: 5px:">
                            <tbody>
                              <tr>
                                <td style="color:#444;">
                                  <p style="width: 75%;margin: 25px auto;font-size: 14px;">
                                    If you didn't register on <%= appName %>,
                                    please ignore this email to ensure no further action.
                                  </p>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </body>

        </html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.WITHDRAW_REQUEST_INITIATED,
        subject: 'Withdraw Request Initiated',
         content: `<!DOCTYPE html>
        <html>
        <head>
          <style type="text/css">
            @font-face {
              font-family: 'Myriad Pro';
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot');
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot?#iefix') format('embedded-opentype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff2') format('woff2'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff') format('woff'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.ttf') format('truetype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.svg#MyriadPro-Regular') format('svg');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            /* Take care of image borders and formatting */

            img {
              max-width: 600px;
              outline: none;
              text-decoration: none;
              -ms-interpolation-mode: bicubic;
            }

            html {
              margin: 0;
              padding: 0;
            }

            a {
              text-decoration: none;
              border: 0;
              outline: none;
              color: #bbbbbb;
            }

            a img {
              border: none;
            }

            /* General styling */

            td,
            h1,
            h2,
            h3 {
              font-family: 'Myriad Pro', sans-serif;
              font-weight: 400;
            }

            td {
              /* text-align: center; */
            }

            body {
              -webkit-font-smoothing: antialiased;
              -webkit-text-size-adjust: none;
              width: 100%;
              height: 100%;
              color: #666;
              background: #fff;
              font-size: 16px;
              height: 100vh;
              width: 100%;
              padding: 0px;
              margin: 0px;
            }

            table {
              border-collapse: collapse !important;
            }

            .headline {
              color: #050a20;
              font-size: 28px;
            }

            .force-full-width {
              width: 100% !important;
            }
          </style>
          <style media="screen" type="text/css">
            @media screen {

              td,
              h1,
              h2,
              h3 {
                font-family: 'Myriad Pro', sans-serif;
              }
            }
          </style>
          <style media="only screen and (max-width: 480px)" type="text/css">
            /* Mobile styles */
            @media only screen and (max-width: 480px) {

              table[class="w320"] {
                width: 100% !important;
              }
            }
          </style>
        </head>

        <body bgcolor="#fff" class="body" style="margin:0; display:block; background:#ffffff; -webkit-text-size-adjust:none">
          <table align="left" cellpadding="0" cellspacing="0" height="100%" width="100%">
            <tbody>
              <tr>
                <td align="left" bgcolor="#fff" valign="top" width="100%">
                  <table cellpadding="0" cellspacing="0" class="w320"
                    style="margin: 0 auto;margin-top: 50px;margin-bottom: 50px;box-shadow: 0 1px 53px rgb(171 171 171 / 12%), 0 1px 12px rgb(205 205 205 / 24%);"
                    width="100%">
                    <tbody>
                      <tr>
                        <td align="left" valign="top">
                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" style="margin: 0 auto; width: 100%;">
                            <tbody style="margin-top: 15px;">
                              <tr>
                                <td style="padding: 40px 20px 30px;background: linear-gradient(to right, #001033, #000000);">
                                  <div style="width: 75%;margin: auto;">
                                    <img alt="After hours logo" height="80"
                                    src="https://afterhours-dev-storage.s3.us-east-1.amazonaws.com/footer-logo.png">
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style="height: 55px;background: linear-gradient(177deg, #001033 9%, #000000 37%, white 38%, white 100%)">
                                </td>
                              </tr>
                              <tr>
                                <td class="headline">
                                  <div style="width: 75%;margin: auto;">
                                    <span style="font-weight: 600;">Withdraw Request Initiated</span>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <table cellpadding="0" cellspacing="0" style="margin: 15px auto;" width="75%">
                                    <tbody>
                                      <tr>
                                        <td style="color:#444; font-weight: 400;"><br>
                                          Hello <span style="font-size: 18px;font-weight: 700;">👋 <%= name %> </span><br><br>
                                          Your Withdraw Request of amount <%= amount %> <%= currencyCode %> has been Initiated. <a href="#"
                                            style="color:#c65d6e;font-style: italic;"></a><br>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </body>

        </html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.WITHDRAW_REQUEST_REJECTED,
        subject: 'Withdraw Request Rejected',
        content: `<!DOCTYPE html>
        <html>
        <head>
          <style type="text/css">
            @font-face {
              font-family: 'Myriad Pro';
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot');
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot?#iefix') format('embedded-opentype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff2') format('woff2'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff') format('woff'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.ttf') format('truetype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.svg#MyriadPro-Regular') format('svg');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            /* Take care of image borders and formatting */

            img {
              max-width: 600px;
              outline: none;
              text-decoration: none;
              -ms-interpolation-mode: bicubic;
            }

            html {
              margin: 0;
              padding: 0;
            }

            a {
              text-decoration: none;
              border: 0;
              outline: none;
              color: #bbbbbb;
            }

            a img {
              border: none;
            }

            /* General styling */

            td,
            h1,
            h2,
            h3 {
              font-family: 'Myriad Pro', sans-serif;
              font-weight: 400;
            }

            td {
              /* text-align: center; */
            }

            body {
              -webkit-font-smoothing: antialiased;
              -webkit-text-size-adjust: none;
              width: 100%;
              height: 100%;
              color: #666;
              background: #fff;
              font-size: 16px;
              height: 100vh;
              width: 100%;
              padding: 0px;
              margin: 0px;
            }

            table {
              border-collapse: collapse !important;
            }

            .headline {
              color: #050a20;
              font-size: 28px;
            }

            .force-full-width {
              width: 100% !important;
            }
          </style>
          <style media="screen" type="text/css">
            @media screen {

              td,
              h1,
              h2,
              h3 {
                font-family: 'Myriad Pro', sans-serif;
              }
            }
          </style>
          <style media="only screen and (max-width: 480px)" type="text/css">
            /* Mobile styles */
            @media only screen and (max-width: 480px) {

              table[class="w320"] {
                width: 100% !important;
              }
            }
          </style>
        </head>

        <body bgcolor="#fff" class="body" style="margin:0; display:block; background:#ffffff; -webkit-text-size-adjust:none">
          <table align="left" cellpadding="0" cellspacing="0" height="100%" width="100%">
            <tbody>
              <tr>
                <td align="left" bgcolor="#fff" valign="top" width="100%">
                  <table cellpadding="0" cellspacing="0" class="w320"
                    style="margin: 0 auto;margin-top: 50px;margin-bottom: 50px;box-shadow: 0 1px 53px rgb(171 171 171 / 12%), 0 1px 12px rgb(205 205 205 / 24%);"
                    width="100%">
                    <tbody>
                      <tr>
                        <td align="left" valign="top">
                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" style="margin: 0 auto; width: 100%;">
                            <tbody style="margin-top: 15px;">
                              <tr>
                                <td style="padding: 40px 20px 30px;background: linear-gradient(to right, #001033, #000000);">
                                  <div style="width: 75%;margin: auto;">
                                    <img alt="After hours logo" height="80"
                                    src="https://afterhours-dev-storage.s3.us-east-1.amazonaws.com/footer-logo.png">
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style="height: 55px;background: linear-gradient(177deg, #001033 9%, #000000 37%, white 38%, white 100%)">
                                </td>
                              </tr>
                              <tr>
                                <td class="headline">
                                  <div style="width: 75%;margin: auto;">
                                    <span style="font-weight: 600;">Withdraw Request Rejected</span>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <table cellpadding="0" cellspacing="0" style="margin: 15px auto;" width="75%">
                                    <tbody>
                                      <tr>
                                        <td style="color:#444; font-weight: 400;"><br>
                                          Hello <span style="font-size: 18px;font-weight: 700;">👋 <%= name %> </span><br><br>
                                          Sorry, Your Withdraw Request of amount <%= amount %> <%= currencyCode %> has been declined by Admin. <a href="#"
                                            style="color:#c65d6e;font-style: italic;"></a><br>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </body>

        </html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.WITHDRAW_REQUEST_SUCCESS,
        subject: 'Withdraw Completed',
        content: `<!DOCTYPE html>
        <html>
        <head>
          <style type="text/css">
            @font-face {
              font-family: 'Myriad Pro';
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot');
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot?#iefix') format('embedded-opentype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff2') format('woff2'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff') format('woff'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.ttf') format('truetype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.svg#MyriadPro-Regular') format('svg');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            /* Take care of image borders and formatting */

            img {
              max-width: 600px;
              outline: none;
              text-decoration: none;
              -ms-interpolation-mode: bicubic;
            }

            html {
              margin: 0;
              padding: 0;
            }

            a {
              text-decoration: none;
              border: 0;
              outline: none;
              color: #bbbbbb;
            }

            a img {
              border: none;
            }

            /* General styling */

            td,
            h1,
            h2,
            h3 {
              font-family: 'Myriad Pro', sans-serif;
              font-weight: 400;
            }

            td {
              /* text-align: center; */
            }

            body {
              -webkit-font-smoothing: antialiased;
              -webkit-text-size-adjust: none;
              width: 100%;
              height: 100%;
              color: #666;
              background: #fff;
              font-size: 16px;
              height: 100vh;
              width: 100%;
              padding: 0px;
              margin: 0px;
            }

            table {
              border-collapse: collapse !important;
            }

            .headline {
              color: #050a20;
              font-size: 28px;
            }

            .force-full-width {
              width: 100% !important;
            }
          </style>
          <style media="screen" type="text/css">
            @media screen {

              td,
              h1,
              h2,
              h3 {
                font-family: 'Myriad Pro', sans-serif;
              }
            }
          </style>
          <style media="only screen and (max-width: 480px)" type="text/css">
            /* Mobile styles */
            @media only screen and (max-width: 480px) {

              table[class="w320"] {
                width: 100% !important;
              }
            }
          </style>
        </head>

        <body bgcolor="#fff" class="body" style="margin:0; display:block; background:#ffffff; -webkit-text-size-adjust:none">
          <table align="left" cellpadding="0" cellspacing="0" height="100%" width="100%">
            <tbody>
              <tr>
                <td align="left" bgcolor="#fff" valign="top" width="100%">
                  <table cellpadding="0" cellspacing="0" class="w320"
                    style="margin: 0 auto;margin-top: 50px;margin-bottom: 50px;box-shadow: 0 1px 53px rgb(171 171 171 / 12%), 0 1px 12px rgb(205 205 205 / 24%);"
                    width="100%">
                    <tbody>
                      <tr>
                        <td align="left" valign="top">
                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" style="margin: 0 auto; width: 100%;">
                            <tbody style="margin-top: 15px;">
                              <tr>
                                <td style="padding: 40px 20px 30px;background: linear-gradient(to right, #001033, #000000);">
                                  <div style="width: 75%;margin: auto;">
                                    <img alt="After hours logo" height="80"
                                    src="https://afterhours-dev-storage.s3.us-east-1.amazonaws.com/footer-logo.png">
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style="height: 55px;background: linear-gradient(177deg, #001033 9%, #000000 37%, white 38%, white 100%)">
                                </td>
                              </tr>
                              <tr>
                                <td class="headline">
                                  <div style="width: 75%;margin: auto;">
                                    <span style="font-weight: 600;">Withdraw Completed</span>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <table cellpadding="0" cellspacing="0" style="margin: 15px auto;" width="75%">
                                    <tbody>
                                      <tr>
                                        <td style="color:#444; font-weight: 400;"><br>
                                          Hello <span style="font-size: 18px;font-weight: 700;">👋 <%= name %> </span><br><br>
                                          Your Withdraw of amount <%= amount %> <%= currencyCode %> completed. <a href="#"
                                            style="color:#c65d6e;font-style: italic;"></a><br>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </body>

        </html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.WITHDRAW_REQUEST_FAILED,
        subject: 'Withdraw Request Failed',
        content: `<!DOCTYPE html>
        <html>
        <head>
          <style type="text/css">
            @font-face {
              font-family: 'Myriad Pro';
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot');
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot?#iefix') format('embedded-opentype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff2') format('woff2'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff') format('woff'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.ttf') format('truetype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.svg#MyriadPro-Regular') format('svg');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            /* Take care of image borders and formatting */

            img {
              max-width: 600px;
              outline: none;
              text-decoration: none;
              -ms-interpolation-mode: bicubic;
            }

            html {
              margin: 0;
              padding: 0;
            }

            a {
              text-decoration: none;
              border: 0;
              outline: none;
              color: #bbbbbb;
            }

            a img {
              border: none;
            }

            /* General styling */

            td,
            h1,
            h2,
            h3 {
              font-family: 'Myriad Pro', sans-serif;
              font-weight: 400;
            }

            td {
              /* text-align: center; */
            }

            body {
              -webkit-font-smoothing: antialiased;
              -webkit-text-size-adjust: none;
              width: 100%;
              height: 100%;
              color: #666;
              background: #fff;
              font-size: 16px;
              height: 100vh;
              width: 100%;
              padding: 0px;
              margin: 0px;
            }

            table {
              border-collapse: collapse !important;
            }

            .headline {
              color: #050a20;
              font-size: 28px;
            }

            .force-full-width {
              width: 100% !important;
            }
          </style>
          <style media="screen" type="text/css">
            @media screen {

              td,
              h1,
              h2,
              h3 {
                font-family: 'Myriad Pro', sans-serif;
              }
            }
          </style>
          <style media="only screen and (max-width: 480px)" type="text/css">
            /* Mobile styles */
            @media only screen and (max-width: 480px) {

              table[class="w320"] {
                width: 100% !important;
              }
            }
          </style>
        </head>

        <body bgcolor="#fff" class="body" style="margin:0; display:block; background:#ffffff; -webkit-text-size-adjust:none">
          <table align="left" cellpadding="0" cellspacing="0" height="100%" width="100%">
            <tbody>
              <tr>
                <td align="left" bgcolor="#fff" valign="top" width="100%">
                  <table cellpadding="0" cellspacing="0" class="w320"
                    style="margin: 0 auto;margin-top: 50px;margin-bottom: 50px;box-shadow: 0 1px 53px rgb(171 171 171 / 12%), 0 1px 12px rgb(205 205 205 / 24%);"
                    width="100%">
                    <tbody>
                      <tr>
                        <td align="left" valign="top">
                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" style="margin: 0 auto; width: 100%;">
                            <tbody style="margin-top: 15px;">
                              <tr>
                                <td style="padding: 40px 20px 30px;background: linear-gradient(to right, #001033, #000000);">
                                  <div style="width: 75%;margin: auto;">
                                    <img alt="After hours logo" height="80"
                                    src="https://afterhours-dev-storage.s3.us-east-1.amazonaws.com/footer-logo.png">
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style="height: 55px;background: linear-gradient(177deg, #001033 9%, #000000 37%, white 38%, white 100%)">
                                </td>
                              </tr>
                              <tr>
                                <td class="headline">
                                  <div style="width: 75%;margin: auto;">
                                    <span style="font-weight: 600;">Withdraw Request Failed</span>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <table cellpadding="0" cellspacing="0" style="margin: 15px auto;" width="75%">
                                    <tbody>
                                      <tr>
                                        <td style="color:#444; font-weight: 400;"><br>
                                          Hello <span style="font-size: 18px;font-weight: 700;">👋 <%= name %> </span><br><br>
                                          Your Withdraw of amount <%= amount %> <%= currencyCode %> failed. Amount will be returned to your wallet. <a href="#"
                                            style="color:#c65d6e;font-style: italic;"></a><br>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </body>

        </html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.KYC_VERIFIED_INITIATED,
        subject: 'KYC Completed',
        content: `<!DOCTYPE html>
        <html>
        <head>
          <style type="text/css">
            @font-face {
              font-family: 'Myriad Pro';
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot');
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot?#iefix') format('embedded-opentype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff2') format('woff2'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff') format('woff'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.ttf') format('truetype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.svg#MyriadPro-Regular') format('svg');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            /* Take care of image borders and formatting */

            img {
              max-width: 600px;
              outline: none;
              text-decoration: none;
              -ms-interpolation-mode: bicubic;
            }

            html {
              margin: 0;
              padding: 0;
            }

            a {
              text-decoration: none;
              border: 0;
              outline: none;
              color: #bbbbbb;
            }

            a img {
              border: none;
            }

            /* General styling */

            td,
            h1,
            h2,
            h3 {
              font-family: 'Myriad Pro', sans-serif;
              font-weight: 400;
            }

            td {
              /* text-align: center; */
            }

            body {
              -webkit-font-smoothing: antialiased;
              -webkit-text-size-adjust: none;
              width: 100%;
              height: 100%;
              color: #666;
              background: #fff;
              font-size: 16px;
              height: 100vh;
              width: 100%;
              padding: 0px;
              margin: 0px;
            }

            table {
              border-collapse: collapse !important;
            }

            .headline {
              color: #050a20;
              font-size: 28px;
            }

            .force-full-width {
              width: 100% !important;
            }
          </style>
          <style media="screen" type="text/css">
            @media screen {

              td,
              h1,
              h2,
              h3 {
                font-family: 'Myriad Pro', sans-serif;
              }
            }
          </style>
          <style media="only screen and (max-width: 480px)" type="text/css">
            /* Mobile styles */
            @media only screen and (max-width: 480px) {

              table[class="w320"] {
                width: 100% !important;
              }
            }
          </style>
        </head>

        <body bgcolor="#fff" class="body" style="margin:0; display:block; background:#ffffff; -webkit-text-size-adjust:none">
          <table align="left" cellpadding="0" cellspacing="0" height="100%" width="100%">
            <tbody>
              <tr>
                <td align="left" bgcolor="#fff" valign="top" width="100%">
                  <table cellpadding="0" cellspacing="0" class="w320"
                    style="margin: 0 auto;margin-top: 50px;margin-bottom: 50px;box-shadow: 0 1px 53px rgb(171 171 171 / 12%), 0 1px 12px rgb(205 205 205 / 24%);"
                    width="100%">
                    <tbody>
                      <tr>
                        <td align="left" valign="top">
                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" style="margin: 0 auto; width: 100%;">
                            <tbody style="margin-top: 15px;">
                              <tr>
                                <td style="padding: 40px 20px 30px;background: linear-gradient(to right, #001033, #000000);">
                                  <div style="width: 75%;margin: auto;">
                                    <img alt="After hours logo" height="80"
                                    src="https://afterhours-dev-storage.s3.us-east-1.amazonaws.com/footer-logo.png">
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style="height: 55px;background: linear-gradient(177deg, #001033 9%, #000000 37%, white 38%, white 100%)">
                                </td>
                              </tr>
                              <tr>
                                <td class="headline">
                                  <div style="width: 75%;margin: auto;">
                                    <span style="font-weight: 600;">Withdraw Completed</span>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <table cellpadding="0" cellspacing="0" style="margin: 15px auto;" width="75%">
                                    <tbody>
                                      <tr>
                                        <td style="color:#444; font-weight: 400;"><br>
                                          Hello <span style="font-size: 18px;font-weight: 700;">👋 <%= name %> </span><br><br>
                                          Your Withdraw of amount <%= amount %> <%= currencyCode %> completed. <a href="#"
                                            style="color:#c65d6e;font-style: italic;"></a><br>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </body>

        </html>`,
        scheduled_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category: EMAIL_TEMPLATE_CATEGORY.KYC_VERIFIED_SUCCESS,
        subject: 'KYC Failed',
        content: `<!DOCTYPE html>
        <html>
        <head>
          <style type="text/css">
            @font-face {
              font-family: 'Myriad Pro';
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot');
              src: url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.eot?#iefix') format('embedded-opentype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff2') format('woff2'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.woff') format('woff'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.ttf') format('truetype'),
                url('http://44.194.100.235:8005/assets/fonts/MyriadPro-Regular.svg#MyriadPro-Regular') format('svg');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            /* Take care of image borders and formatting */

            img {
              max-width: 600px;
              outline: none;
              text-decoration: none;
              -ms-interpolation-mode: bicubic;
            }

            html {
              margin: 0;
              padding: 0;
            }

            a {
              text-decoration: none;
              border: 0;
              outline: none;
              color: #bbbbbb;
            }

            a img {
              border: none;
            }

            /* General styling */

            td,
            h1,
            h2,
            h3 {
              font-family: 'Myriad Pro', sans-serif;
              font-weight: 400;
            }

            td {
              /* text-align: center; */
            }

            body {
              -webkit-font-smoothing: antialiased;
              -webkit-text-size-adjust: none;
              width: 100%;
              height: 100%;
              color: #666;
              background: #fff;
              font-size: 16px;
              height: 100vh;
              width: 100%;
              padding: 0px;
              margin: 0px;
            }

            table {
              border-collapse: collapse !important;
            }

            .headline {
              color: #050a20;
              font-size: 28px;
            }

            .force-full-width {
              width: 100% !important;
            }
          </style>
          <style media="screen" type="text/css">
            @media screen {

              td,
              h1,
              h2,
              h3 {
                font-family: 'Myriad Pro', sans-serif;
              }
            }
          </style>
          <style media="only screen and (max-width: 480px)" type="text/css">
            /* Mobile styles */
            @media only screen and (max-width: 480px) {

              table[class="w320"] {
                width: 100% !important;
              }
            }
          </style>
        </head>

        <body bgcolor="#fff" class="body" style="margin:0; display:block; background:#ffffff; -webkit-text-size-adjust:none">
          <table align="left" cellpadding="0" cellspacing="0" height="100%" width="100%">
            <tbody>
              <tr>
                <td align="left" bgcolor="#fff" valign="top" width="100%">
                  <table cellpadding="0" cellspacing="0" class="w320"
                    style="margin: 0 auto;margin-top: 50px;margin-bottom: 50px;box-shadow: 0 1px 53px rgb(171 171 171 / 12%), 0 1px 12px rgb(205 205 205 / 24%);"
                    width="100%">
                    <tbody>
                      <tr>
                        <td align="left" valign="top">
                          <table bgcolor="#fff" cellpadding="0" cellspacing="0" style="margin: 0 auto; width: 100%;">
                            <tbody style="margin-top: 15px;">
                              <tr>
                                <td style="padding: 40px 20px 30px;background: linear-gradient(to right, #001033, #000000);">
                                  <div style="width: 75%;margin: auto;">
                                    <img alt="After hours logo" height="80"
                                    src="https://afterhours-dev-storage.s3.us-east-1.amazonaws.com/footer-logo.png">
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style="height: 55px;background: linear-gradient(177deg, #001033 9%, #000000 37%, white 38%, white 100%)">
                                </td>
                              </tr>
                              <tr>
                                <td class="headline">
                                  <div style="width: 75%;margin: auto;">
                                    <span style="font-weight: 600;">Withdraw Request Failed</span>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <table cellpadding="0" cellspacing="0" style="margin: 15px auto;" width="75%">
                                    <tbody>
                                      <tr>
                                        <td style="color:#444; font-weight: 400;"><br>
                                          Hello <span style="font-size: 18px;font-weight: 700;">👋 <%= name %> </span><br><br>
                                          Your Withdraw of amount <%= amount %> <%= currencyCode %> failed. Amount will be returned to your wallet. <a href="#"
                                            style="color:#c65d6e;font-style: italic;"></a><br>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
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
