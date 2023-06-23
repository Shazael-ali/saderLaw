/**
 * website.ts Common Script File
 *
 * @project yii2
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, June 23, 2023 at 08:24 AM GMT+3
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
