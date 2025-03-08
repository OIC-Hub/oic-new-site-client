import React from "react";
import { courses } from "./Data/ServicesHomePage";

interface TrackData {
  track1: string;
  word1: string;
  track2: string;
  word2: string;
  track3: string;
  word3: string;
}

const DurationAndTracks: React.FC = () => {
  return (
    <section>
      <div>
        <h1>Course Duration & Learning Tracks</h1>
        <p>
          We offer flexible learning schedules to suit different learning paces:
        </p>
        <div>
          {courses.trackData.map((data: TrackData, index: number) => (
            <div key={index}>
              <div>
                <p>{data.track1} - </p>
                <hr />
                <p>{data.word1}</p>
              </div>
              <div>
                <p>{data.track2} - </p>
                <hr />
                <p>{data.word2}</p>
              </div>
              <div>
                <p>{data.track3} - </p>
                <hr />
                <p>{data.word3}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DurationAndTracks;
