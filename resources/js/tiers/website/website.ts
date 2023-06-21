/**
 * website.ts Common Script File
 *
 * @project yii2
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, June 21, 2023 at 04:08 PM GMT+3
 *
 */

import "@scss/tiers/website/website.scss";

(() => {

    function main()
    {
        // TODO...
    }

    document.addEventListener("readystatechange", async (event: any) => {
        if (event.target.readyState === 'complete') {
            main()
        }
    })

})()