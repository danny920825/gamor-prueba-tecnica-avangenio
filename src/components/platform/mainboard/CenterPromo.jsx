/* eslint-disable @next/next/no-img-element */
"use client";

export default function CenterPromo({ selected = [], onRemove }) {
  const heroSrc = "/images/hero.png";

  return (
    <div className="promoCenter">
      <div className="promoCenter__card">
        <div className="promoCenter__header">
          <p className="promoCenter__kicker">Fortnite New Season</p>
          <p className="promoCenter__sub">Join Live Stream</p>
        </div>

        <div className="promoCenter__timer">
          <span>{new Date().getHours().toString().padStart(2, 0)}</span>
          <span>:</span>
          <span>{new Date().getMinutes().toString().padStart(2, 0)}</span>
        </div>
        {selected.length > 0 && (
          <div className="promoCenter__squad">
            <ul className="promoCenter__list">
              {selected.map((streamer) => {
                const initials = streamer.name?.slice(0, 2).toUpperCase();
                const useImage = streamer.avatar?.startsWith("/images/");

                return (
                  <li key={streamer.id} className="promoCenter__item">
                    <div className="promoCenter__avatar">
                      {useImage ? (
                        <img
                          src={streamer.avatar}
                          alt={`Avatar of ${streamer.name}`}
                          width={36}
                          height={36}
                        />
                      ) : (
                        <span className="promoCenter__avatarFallback">
                          {initials}
                        </span>
                      )}
                    </div>
                    <div className="promoCenter__info">
                      <span className="promoCenter__name">{streamer.name}</span>
                      <span className="promoCenter__meta">
                        {streamer.game?.toUpperCase()} · {streamer.viewers}{" "}
                        viewers
                      </span>
                    </div>
                    <button
                      type="button"
                      className="promoCenter__remove"
                      aria-label={`Remove ${streamer.name} from squad`}
                      onClick={() => onRemove?.(streamer.id)}
                    >
                      ✕
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        <div className="promoCenter__imageWrap">
          <img src={heroSrc} alt="Featured streamer" fill="true" />
        </div>
      </div>
    </div>
  );
}
