# Contributing to oneparklane.org

Thanks for helping! This is an **unofficial**, volunteer-maintained site for One Park Lane (Strata Plan BCS1128). It isn't affiliated with or endorsed by the strata corporation, council or property manager.

## Content rules

Everything in this repository is **public**. Before you open an issue or pull request, make sure your contribution contains **none** of the following:

- names, unit numbers, phone numbers or emails of owners or residents
- door, buzz, fob or alarm codes, or any other security details
- council meeting minutes, correspondence or confidential or unpublished strata business
- anything that claims to speak on behalf of the strata corporation or council

Also please:

- **Be factual and neutral.** Link to an official source (bylaws, the *Strata Property Act*, city or government sites) where you can.
- **Point people to the property manager** for anything official, like approvals, fees, complaints or repairs.
- **Update `lastReviewed`** on any page you've checked.
- **Mark unverified facts** as `<span class="todo">TODO: verify …</span>` instead of guessing.

## Quick edits (no setup needed)

Every page has a **"Suggest an edit"** link at the bottom. It opens the file on GitHub, where you can edit it in your browser and propose the change as a pull request.

## Local development

Requires Node.js 22.23.4+ (CI uses Node 24).

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # type-check
npm run build    # build to dist/
```

Pull requests run `npm run check` and `npm run build` automatically. Merging to `main` deploys to https://oneparklane.org.
