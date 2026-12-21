// The logo is a filled circle, so each mode needs the opposite one: the white
// circle on dark surfaces and the dark circle on light ones. Both are in the
// markup and CSS shows the right one (the `dark` class is on <html>, set by
// next-themes before first paint), so there's no flash of the wrong logo.
function Logo() {
   return (
      <>
         {/* eslint-disable @next/next/no-img-element */}
         <img src="/images/logo-dark.svg" alt="kefer logo" width={40} height={40} className="hidden size-10 dark:block" />
         <img src="/images/logo-light.svg" alt="kefer logo" width={40} height={40} className="block size-10 dark:hidden" />
         {/* eslint-enable @next/next/no-img-element */}
      </>
   );
}

export default Logo
