---
title: Parking occupancy and Bengali license plate recognition
description: How I used live CCTV feeds, YOLOv8 and character recognition to monitor parking spaces and read plates in a garage in Dhaka.
---

## Counting occupied spaces

In the company garage, I marked each parking space as a region in one of
two camera views. I trained a YOLOv8 car detector on a public parking
dataset, then fine-tuned it on images I collected and labeled from each
camera.

I processed the two video streams in separate threads. When the center of
a detected car fell inside a space, the service marked it as occupied.
Every five seconds, it sent the status of each space to the parking
display through an API.

## Reading plates at the gate

A third camera captured moving vehicles at the gate. One model located
the plate in each frame. A second read the Bengali characters from the
cropped image. I checked the result against the expected plate format
before sending it to the server.

I set up the cameras, network and GPU machines for the prototype.
Bondstein put a later version into commercial use.
