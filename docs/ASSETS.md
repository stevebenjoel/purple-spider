# Asset register

Stock photography is downloaded locally from Pexels, with responsive image optimisation through Next.js. Stock source files are resized to 1,800 pixels wide and JPEG-compressed. The CNG truck is an original AI-generated illustration, requested by the owner, replacing the generic freight-truck photograph. Image captions and alt text identify illustrative imagery.

## Free stock photography

Verified 19 December 2026. The [Pexels licence](https://www.pexels.com/license/) permits free commercial website use and modification without mandatory attribution. It does not permit implied endorsement, resale of unaltered photographs, or use as a trademark. The credits below preserve provenance. No stock image is used as the company logo.

| Local file                           | Photographer and source                                                                                                                          | Use                                                                                                    |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `public/images/fleet-road.jpg`       | [Sergei Skrynnik — white truck on the road](https://www.pexels.com/photo/photo-of-a-white-truck-on-the-road-11053644/)                           | Retained previous image; replaced by the original CNG tube-trailer illustration.                       |
| `public/images/estate.jpg`           | [Gustavo Galeano Maz — exterior of a modern villa](https://www.pexels.com/photo/exterior-of-a-modern-villa-13752348/)                            | Estate energy hero; illustrative residential power needs.                                              |
| `public/images/estate-community.jpg` | [Tom Fisk — aerial residential area](https://www.pexels.com/photo/aerial-view-of-residential-area-7339343/)                                      | Community and estate planning; photographed in Indonesia, not presented as a Nigerian company project. |
| `public/images/aviation.jpg`         | [Joerg Mangelsen — private jet at sunset](https://www.pexels.com/photo/private-jet-at-sunset-on-runway-28772726/)                                | Aviation concierge; no aircraft ownership or operator affiliation implied.                             |
| `public/images/rice.jpg`             | [Pixabay — rice grain](https://www.pexels.com/photo/rice-grain-164504/)                                                                          | Rice supply and harvest imagery; no mill ownership claim.                                              |
| `public/images/partnership.jpg`      | [Harrun Muhammad — engineers discussing construction plans](https://www.pexels.com/photo/team-of-engineers-discuss-construction-plans-37198884/) | Partnerships and project overview; stock subjects in Abuja, not company staff or endorsers.            |
| `public/images/lagos.jpg`            | [FERA — Lagos skyline at sunset](https://www.pexels.com/photo/skyline-of-lagos-at-sunset-captured-from-water-36602313/)                          | Nigerian context for about and business pages; not an office-location claim.                           |

## Original CNG truck illustration

`public/images/cng-tube-trailer.png` is an original AI-generated illustration created with the built-in image generation tool at the owner’s request. It shows long cylinder tubes on an open-frame CNG virtual-pipeline trailer. See [generation provenance and full prompt](CNG-IMAGE.md).

## Original assets and typography

| Asset                                                         | Source / rights                                              | Purpose                                                                                |
| ------------------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `public/fleet.svg`, `public/estate.svg`, `public/network.svg` | Original illustrations authored for this project             | Retained illustration source assets; photography is used in the current page layouts.  |
| Previous geometric wordmark                                   | Original typography and geometric network drawing            | Retired from the live layout after the owner supplied the company logos.               |
| `public/social.svg`                                           | Original vector social design source                         | Companion design; actual social metadata uses the generated PNG at `/opengraph-image`. |
| `public/fonts/*.woff2`                                        | Manrope via @fontsource/manrope 5.3.2; SIL Open Font License | Local 400/600/800 Latin weights. Licence retained in `public/fonts/OFL.txt`.           |

Before replacing an image, verify its licence, record the creator and source here, and ensure its caption does not misrepresent ownership, location, staff membership or endorsement. Keep image alt text descriptive of the actual photograph.

## Brand assets supplied by the owner

`public/brand/purple-spider-light.jpeg` and `public/brand/purple-spider-dark.jpeg` are the original logo JPEGs supplied by the company on 21 December 2026, copied without redrawing or recolouring. The light version appears in the header; the dark version appears in the footer. Their backgrounds are part of the supplied JPEGs, not transparency. These replace the original geometric wordmark in the live layout.
