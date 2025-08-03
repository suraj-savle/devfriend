"use client"

export function Sponsored() {
  return (
    <div className="w-full max-w-60 my-2 p-4 border rounded-lg bg-muted/50 overflow-hidden">
      {/* Required "Sponsored" disclosure */}
      <div className="text-xs font-medium text-muted-foreground mb-2">ADVERTISEMENT</div>
      
      {/* Ad Content - Replace with your actual ad */}
      <a 
        href="https://example.com/redirect?partner=sponsor&target=YOUR_LINK" 
        rel="sponsored noopener noreferrer"
        className="block group"
      >
        
      </a>

      {/* Advertising contact information */}
      <div className="mt-4 pt-3 border-t border-muted">
        <p className="text-xs text-muted-foreground text-center">
          Want to advertise here?{' '}
          <a 
            href="mailto:ads@yourwebsite.com?subject=Advertising Inquiry" 
            className="text-primary hover:underline"
          >
            Contact us
          </a>{' '}
          for sponsorship opportunities
        </p>
      </div>

      {/* Disclaimer text */}
      <div className="text-xs text-muted-foreground mt-2 text-center">
        Content provided by our sponsors
      </div>
    </div>
  )
}