import type { SVGProps } from "react";

const LinkedInIcon = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            {...props}
        >
            <path
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
                d="M20 20h-4v-6.999c0-1.92-.847-2.991-2.366-2.991-1.653 0-2.634 1.116-2.634 2.991V20H7V7h4v1.462S12.255 6.26 15.083 6.26C17.912 6.26 20 7.986 20 11.558V20ZM2.442 4.921C1.093 4.921 0 3.819 0 2.46 0 1.102 1.093 0 2.442 0c1.348 0 2.441 1.102 2.441 2.46.001 1.359-1.093 2.461-2.441 2.461ZM0 20h5V7H0v13Z"
            />
        </svg>
    );
};

export default LinkedInIcon;