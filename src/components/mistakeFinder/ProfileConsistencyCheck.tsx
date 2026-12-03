import { calculateAgeFromDob } from '../../services/profileService';
import { CitizenProfile } from '../../types';

export function ProfileConsistencyCheck({
  profile,
  selectedState,
  selectedDistrict,
}: {
  profile: CitizenProfile;
  selectedState: string;
  selectedDistrict: string;
}) {
  const age = calculateAgeFromDob(profile.dateOfBirth);
  const stateMatches = !profile.state || profile.state === selectedState;
  const districtMatches = !profile.district || profile.district === selectedDistrict;

  return (
    <section className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-sm">
      <h2 className="font-title text-[16px] font-semibold text-navy mb-3">
        Profile Consistency Snapshot
      </h2>
      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-md bg-light-surface-container p-3.5">
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase text-grey">Profile Name</dt>
          <dd className="font-body text-[13px] font-semibold text-navy mt-0.5">
            {profile.fullName || 'Missing'}
          </dd>
        </div>
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase text-grey">DOB &amp; Age</dt>
          <dd className="font-mono text-[13px] text-navy mt-0.5">
            {profile.dateOfBirth ? `${profile.dateOfBirth} (${age} yrs)` : 'Missing'}
          </dd>
        </div>
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase text-grey">Jurisdiction Match</dt>
          <dd
            className={`font-body text-[13px] font-semibold mt-0.5 ${
              stateMatches && districtMatches ? 'text-light-on-success-container' : 'text-light-on-warning-container'
            }`}
          >
            {stateMatches && districtMatches
              ? `Matched (${selectedDistrict})`
              : `${profile.district}, ${profile.state} vs ${selectedDistrict}, ${selectedState}`}
          </dd>
        </div>
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase text-grey">PIN &amp; Address Type</dt>
          <dd className="font-mono text-[13px] text-navy mt-0.5">
            {profile.pinCode || '------'} · {profile.addressType}
          </dd>
        </div>
      </dl>
    </section>
  );
}
